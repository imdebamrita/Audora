"use client";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Clock, Trash2, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { deleteLecture } from '@/lib/actions/lecture/delete';
import { useState } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface LectureListClientProps {
    lecture: {
        id: string;
        topic: string;
        status: string;
        audioUrl?: string;
        createdAt: string;
    };
}

export function LectureListItem({ lecture }: LectureListClientProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const router = useRouter();

    const handleDelete = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!confirm("Are you sure you want to delete this lecture?")) return;

        setIsDeleting(true);
        try {
            const result = await deleteLecture({ lectureId: lecture.id });
            if (result.success) {
                toast.success("Lecture deleted");
                router.refresh();
            } else {
                toast.error(result.error || "Failed to delete lecture");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div
            className="w-full flex items-center justify-between text-left p-3 text-sm group hover:bg-accent/50 rounded-md transition-colors relative"
        >
            <Link href={`/${lecture.id}`} className="absolute inset-0 z-0" aria-label={`View ${lecture.topic}`} />

            <div className="flex items-center gap-3 min-w-0 flex-1 z-10 pointer-events-none">
                <MessageSquare className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="truncate font-medium">{lecture.topic}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{formatTimeAgo(lecture.createdAt)}</span>
                        <Separator
                            orientation="vertical"
                            className="mr-2 data-[orientation=vertical]:h-4"
                        />
                        {getStatusBadge(lecture.status)}
                    </div>
                </div>
            </div>

            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive z-20 relative"
                onClick={handleDelete}
                disabled={isDeleting}
            >
                {isDeleting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                    <Trash2 className="h-4 w-4" />
                )}
            </Button>
        </div>
    );
}

function getStatusBadge(status: string) {
    switch (status) {
        case 'done':
            return <Badge variant="default" className="text-xs">Ready</Badge>;
        case 'processing':
            return <Badge variant="secondary" className="text-xs">Processing</Badge>;
        case 'error':
            return <Badge variant="destructive" className="text-xs">Error</Badge>;
        default:
            return <Badge variant="outline" className="text-xs">Pending</Badge>;
    }
}

function formatTimeAgo(date: string) {
    const now = new Date();
    const lectureDate = new Date(date);
    const diffMs = now.getTime() - lectureDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
}
