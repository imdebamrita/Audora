"use client";

import { Button } from "@/components/ui/button";
import { Trash2, Loader2 } from "lucide-react";
import { deleteLecture } from "@/lib/actions/lecture/delete";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface LectureActionsProps {
    lectureId: string;
}

export function LectureActions({ lectureId }: LectureActionsProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this lecture?")) return;

        setIsDeleting(true);
        try {
            const result = await deleteLecture({ lectureId });
            if (result.success) {
                toast.success("Lecture deleted");
                router.push("/"); // Redirect to home/dashboard after deletion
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
        <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
            className="shrink-0"
        >
            {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
                <Trash2 className="h-4 w-4 mr-2" />
            )}
            Delete
        </Button>
    );
}
