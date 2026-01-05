"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import connectDB from "@/lib/db";
import LectureModel, { type Lecture } from "@/lib/models/Lecture";
import type { CreateLectureData, LectureResponse } from "@/lib/types/lecture";

export async function getLectures(): Promise<LectureResponse> {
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

    const lectures = await LectureModel.find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return {
      success: true,
      data: lectures.map((lecture: any) => ({
        id: lecture._id.toString(),
        topic: lecture.topic,
        chunks: lecture.chunks,
        status: lecture.status,
        audioUrl: lecture.audioUrl,
        textUrl: lecture.textUrl,
        createdAt: lecture.createdAt,
        updatedAt: lecture.updatedAt,
      })),
    };
  } catch (error) {
    console.error("Error fetching lectures:", error);
    return {
      success: false,
      error: "Failed to fetch lectures",
    };
  }
}
