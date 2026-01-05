"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import connectDB from "@/lib/db";
import LectureModel, { type Lecture } from "@/lib/models/Lecture";
import type { CreateLectureData, LectureResponse } from "@/lib/types/lecture";

export async function getLectureById(
  lectureId: string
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

    const lecture = await LectureModel.findOne({
      _id: lectureId,
      userId: session.user.id,
    }).lean();

    if (!lecture) {
      return {
        success: false,
        error: "Lecture not found",
      };
    }

    // const audioUrl = (lecture as any).audioUrl.replace("//", "/");
    // const textUrl = (lecture as any).textUrl.replace("//", "/");

    // console.log("audioUrl", audioUrl);
    // console.log("textUrl", textUrl);
    return {
      success: true,
      data: {
        id: (lecture as any)._id.toString(),
        topic: (lecture as any).topic,
        chunks: (lecture as any).chunks,
        status: (lecture as any).status,
        audioUrl: (lecture as any).audioUrl,
        textUrl: (lecture as any).textUrl,
        errorMessage: (lecture as any).errorMessage,
        createdAt: (lecture as any).createdAt,
        updatedAt: (lecture as any).updatedAt,
      },
    };
  } catch (error) {
    console.error("Error fetching lecture:", error);
    return {
      success: false,
      error: "Failed to fetch lecture",
    };
  }
}
