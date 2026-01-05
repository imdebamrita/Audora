"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import connectDB from "@/lib/db";
import LectureModel from "@/lib/models/Lecture";
import type { DeleteLectureData, LectureResponse } from "@/lib/types/lecture";

export async function deleteLecture(
  data: DeleteLectureData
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

    // Find and delete the lecture (only if it belongs to the current user)
    const lecture = await LectureModel.findOneAndDelete({
      _id: data.lectureId,
      userId: session.user.id,
    });

    if (!lecture) {
      return {
        success: false,
        error: "Lecture not found or unauthorized",
      };
    }

    // Here you would also clean up any associated files/resources
    // For example, delete audio/text files from storage
    if (lecture.audioUrl) {
      // Delete audio file from storage
      console.log("Would delete audio file:", lecture.audioUrl);
    }

    if (lecture.textUrl) {
      // Delete text file from storage
      console.log("Would delete text file:", lecture.textUrl);
    }

    // Revalidate the dashboard page to remove deleted lecture
    revalidatePath("/dashboard");

    return {
      success: true,
      data: {
        id: lecture._id.toString(),
        topic: lecture.topic,
      },
    };
  } catch (error) {
    console.error("Error deleting lecture:", error);
    return {
      success: false,
      error: "Failed to delete lecture. Please try again.",
    };
  }
}

// export async function getLectureById(
//   lectureId: string
// ): Promise<LectureResponse> {
//   try {
//     const user = await currentUser();

//     if (!user) {
//       return {
//         success: false,
//         error: "Authentication required",
//       };
//     }

//     await connectDB();

//     const lecture = await LectureModel.findOne({
//       _id: lectureId,
//       userId: user.id,
//     }).lean();

//     if (!lecture) {
//       return {
//         success: false,
//         error: "Lecture not found",
//       };
//     }

//     return {
//       success: true,
//       data: {
//         id: (lecture as any)._id.toString(),
//         topic: (lecture as any).topic,
//         chunks: (lecture as any).chunks,
//         status: (lecture as any).status,
//         audioUrl: (lecture as any).audioUrl,
//         textUrl: (lecture as any).textUrl,
//         errorMessage: (lecture as any).errorMessage,
//         createdAt: (lecture as any).createdAt,
//         updatedAt: (lecture as any).updatedAt,
//       },
//     };
//   } catch (error) {
//     console.error("Error fetching lecture:", error);
//     return {
//       success: false,
//       error: "Failed to fetch lecture",
//     };
//   }
// }
