import { notFound } from "next/navigation";
import { getLectureById } from "@/lib/actions/lecture/getLectureById";
import { LecturePlayer } from "@/components/lecture/lecture-player";
import Dashboard from "@/components/layout/dashboard";
import { fetchTranscriptText } from "@/lib/utils/fetch-lecture-text";
import { LectureActions } from "@/components/lecture/lecture-actions";

export default async function LecturePage({
    params,
}: {
    params: Promise<{ lectureId: string }>;
}) {
    const { lectureId } = await params;
    const result = await getLectureById(lectureId);
    console.log("LecturePage render", { lectureId, result });
    if (!result.success || !result.data) {
        notFound();
    }

    const lecture = result.data as {
        id: string;
        topic: string;
        status: "pending" | "processing" | "done" | "error";
        audioUrl?: string | null;
        textUrl?: string | null;
        errorMessage?: string | null;
        createdAt?: string | Date;
        updatedAt?: string | Date;
    };

    const transcript = await fetchTranscriptText(lecture.textUrl);

    console.log("transcript", { transcript });

    return (
        <Dashboard>
            <div className="h-full relative">
                <div className="max-w-5xl mx-auto px-6 md:px-8 pt-8 pb-32">
                    <div className="flex items-start justify-between gap-4">
                        <h1 className="text-2xl font-semibold line-clamp-2 break-words flex-1" title={lecture.topic}>
                            {lecture.topic}
                        </h1>
                        <LectureActions lectureId={lecture.id} />
                    </div>

                    <div className="mt-6">
                        {lecture.status === "error" ? (
                            <div className="rounded-md border border-destructive/50 bg-destructive/10 p-4 text-destructive">
                                {lecture.errorMessage ?? "An error occurred while generating this lecture."}
                            </div>
                        ) : transcript ? (
                            <article className="prose dark:prose-invert max-w-none whitespace-pre-wrap">
                                {transcript}
                            </article>
                        ) : (
                            <div className="text-sm text-muted-foreground">Transcript is not available yet.</div>
                        )}
                    </div>
                </div>

                <LecturePlayer title={lecture.topic} audioUrl={lecture.audioUrl ?? undefined} />
            </div>
        </Dashboard>
    );
}


