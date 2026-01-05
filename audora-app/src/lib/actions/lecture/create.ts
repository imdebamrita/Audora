"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import connectDB from "@/lib/db";
import LectureModel, { type Lecture } from "@/lib/models/Lecture";
import type { CreateLectureData, LectureResponse } from "@/lib/types/lecture";
import { Types } from "mongoose";
import { redirect } from "next/navigation";

export async function createLecture(
  data: CreateLectureData
): Promise<LectureResponse> {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return {
        success: false,
        error: "Authentication required",
      };
    }

    await connectDB();

    // Create new lecture record
    const lecture = new LectureModel({
      userId: session.user.id,
      topic: data.topic,
      chunks: data.chunks,
      status: "pending",
    });

    const savedLecture = await lecture.save();

    // Revalidate the dashboard page to show new lecture
    revalidatePath("/");

    // Trigger TTS microservice to generate audio and transcript
    try {
      // Mark as processing while we wait for the microservice
      await LectureModel.findByIdAndUpdate(savedLecture._id, {
        status: "processing",
      });

      console.log("calling TTS service");
      const baseUrl = process.env.TTS_SERVICE_URL || "http://127.0.0.1:8000";
      const res = await fetch(`${baseUrl}/generate-audio`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: session.user.id,
          topic: data.topic,
          chunks: data.chunks,
        }),
        // Avoid caching in edge runtimes, ensure server fetch
        cache: "no-store",
      });

      const ttsResponseJson = (await res.json()) as {
        audio_url?: string;
        text_url?: string;
      };
      console.log("TTS service response:", ttsResponseJson);

      if (!res.ok) {
        const msg = `TTS service error: ${res.status} ${res.statusText}`;
        throw new Error(msg);
      }

      console.log("TTS service response:", ttsResponseJson);

      await LectureModel.findByIdAndUpdate(savedLecture._id, {
        status: "done",
        audioUrl: ttsResponseJson.audio_url ?? undefined,
        textUrl: ttsResponseJson.text_url ?? undefined,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("TTS microservice call failed:", message);
      await LectureModel.findByIdAndUpdate(savedLecture._id, {
        status: "error",
        errorMessage: message,
      });
    }

    // Revalidate the dashboard page to show new lecture
    revalidatePath("/");

    // Return current record snapshot after processing attempt
    const latest = await LectureModel.findById(savedLecture._id).lean();
    return {
      success: true,
      data: latest
        ? {
            id: (latest as any)._id.toString(),
            topic: (latest as any).topic,
            status: (latest as any).status,
            audioUrl: (latest as any).audioUrl,
            textUrl: (latest as any).textUrl,
            errorMessage: (latest as any).errorMessage,
            createdAt: (latest as any).createdAt,
            updatedAt: (latest as any).updatedAt,
          }
        : {
            id: savedLecture._id.toString(),
            topic: savedLecture.topic,
            status: savedLecture.status,
            createdAt: savedLecture.createdAt,
          },
    };
  } catch (error) {
    console.error("Error creating lecture:", error);
    return {
      success: false,
      error: "Failed to create lecture. Please try again.",
    };
  }
}
