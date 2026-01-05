import { Suspense } from 'react';
import { LectureInterfaceClient } from '@/components/lecture/lecture-interface-client';
import { getLectures } from '@/lib/actions/lecture/getLectures';

export async function LectureInterfaceServer() {
    return (
        <div className="flex flex-col h-full">
            <Suspense fallback={<LectureInterfaceSkeleton />}>
                <LectureInterfaceContent />
            </Suspense>
        </div>
    );
}

async function LectureInterfaceContent() {
    const response = await getLectures();
    const lectures = response.success ? response.data : [];

    return <LectureInterfaceClient initialLectures={lectures} />;
}

function LectureInterfaceSkeleton() {
    return (
        <div className="flex flex-col h-screen animate-pulse">
            <div className="flex-1 p-6">
                <div className="max-w-2xl mx-auto space-y-6">
                    {/* Input skeleton */}
                    <div className="space-y-4">
                        <div className="h-4 bg-muted rounded w-1/4"></div>
                        <div className="h-32 bg-muted rounded"></div>
                        <div className="flex gap-2">
                            <div className="h-10 bg-muted rounded flex-1"></div>
                            <div className="h-10 bg-muted rounded w-24"></div>
                        </div>
                    </div>

                    {/* Content skeleton */}
                    <div className="space-y-4">
                        <div className="h-4 bg-muted rounded w-1/3"></div>
                        <div className="space-y-2">
                            <div className="h-4 bg-muted rounded"></div>
                            <div className="h-4 bg-muted rounded"></div>
                            <div className="h-4 bg-muted rounded w-3/4"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Audio player skeleton */}
            <div className="h-20 bg-muted border-t"></div>
        </div>
    );
}
