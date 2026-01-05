import { ScrollArea } from '@/components/ui/scroll-area';
import { getLectures } from '@/lib/actions/lecture/getLectures';
import { MessageSquare, AlertCircle } from 'lucide-react';
import { LectureListItem } from '@/components/lecture/lecture-list-item';

const LectureList = async () => {
    const response = await getLectures();

    if (!response.success || !response.data) {
        return (
            <div className="flex items-center gap-2 p-4 text-muted-foreground">
                <AlertCircle className="h-4 w-4" />
                <span>Failed to load lectures</span>
            </div>
        );
    }

    const lectures = response.data;
    // const newLectures = Array.from({ length: 10 }, () => lectures).flat();

    if (lectures.length === 0) {
        return (
            <div className="flex flex-col items-center gap-3 p-8 text-center">
                <MessageSquare className="h-8 w-8 text-muted-foreground" />
                <div>
                    <h3 className="font-medium text-foreground">No lectures yet</h3>
                    <p className="text-sm text-muted-foreground">
                        Create your first lecture to get started
                    </p>
                </div>
            </div>
        );
    }

    return (
        <ScrollArea className="h-full">
            <h3 className="px-2 text-xs font-medium text-muted-foreground mb-2">Recent Lectures</h3>
            <div className="space-y-1 p-2">
                {lectures.map((lecture: any, idx: number) => (
                    <LectureListItem key={lecture.id + idx} lecture={lecture} />
                ))}
            </div>
        </ScrollArea>
    );
}

export default LectureList;