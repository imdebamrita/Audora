"use client";

interface LecturePlayerProps {
    title: string;
    audioUrl?: string | null;
}

export function LecturePlayer({ title, audioUrl }: LecturePlayerProps) {
    const newAudioUrl = audioUrl?.split("\\").join("/");

    if (!newAudioUrl) return null;

    return (
        <div className="absolute w-full bottom-0 left-0 right-0 z-50 border-t bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/75 shadow-lg">
            <div className="mx-auto max-w-5xl px-4 py-4 flex flex-col gap-2">
                <div className="text-sm font-medium truncate px-1" title={title}>
                    {title}
                </div>
                <audio
                    src={newAudioUrl}
                    controls
                    className="w-full h-10"
                    preload="metadata"
                />
            </div>
        </div>
    );
}
