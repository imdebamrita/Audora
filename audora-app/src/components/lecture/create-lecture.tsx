'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createLecture } from '@/lib/actions/lecture/create';
import { Send, Loader2, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function CreateLecture() {
    const [isLoading, setIsLoading] = useState(false);
    const [topic, setTopic] = useState('');
    const [duration, setDuration] = useState('15'); // Duration in minutes
    const router = useRouter();

    // Duration options with corresponding chunks (each chunk ≈ 5 minutes)
    const durationOptions = [
        { value: '10', label: '10 min', chunks: 2, estimate: '~1 min' },
        { value: '15', label: '15 min', chunks: 3, estimate: '~2 min' },
        { value: '20', label: '20 min', chunks: 4, estimate: '~2.5 min' },
        { value: '25', label: '25 min', chunks: 5, estimate: '~3 min' },
    ];

    const getChunksForDuration = (duration: string) => {
        const option = durationOptions.find(opt => opt.value === duration);
        return option ? option.chunks : 3; // Default to 3 chunks (15 min)
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic.trim()) return;

        setIsLoading(true);
        try {
            const chunks = getChunksForDuration(duration);
            const result = await createLecture({
                topic: topic,
                chunks,
            });

            if (result.success) {
                setTopic('');
                toast.success("Lecture creation started!");
                router.refresh();
            } else {
                toast.error("Failed to create lecture");
            }
        } catch (error) {
            console.error('Error creating lecture:', error);
            toast.error("An error occurred");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full flex justify-center items-start">
            <form onSubmit={handleSubmit} className="relative w-full max-w-2xl">
                <div className={`relative flex flex-col items-center p-2 space-y-2 bg-card rounded-2xl border shadow-sm transition-all duration-200 ${isLoading ? 'opacity-80 pointer-events-none' : 'hover:shadow-md'}`}>
                    <div className='flex items-center w-full gap-3 px-2'>
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary shrink-0">
                            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                        </div>
                        <Input
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder={isLoading ? "Generating your lecture..." : "What do you want to learn today?"}
                            disabled={isLoading}
                            className="flex-1 border-none shadow-none !bg-transparent text-foreground placeholder:text-muted-foreground/70 p-0 h-14 text-lg focus-visible:ring-0"
                        />
                        <Button
                            type="submit"
                            disabled={!topic.trim() || isLoading}
                            size="icon"
                            className="h-10 w-10 rounded-full shrink-0 transition-all"
                        >
                            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5 ml-0.5" />}
                        </Button>
                    </div>

                    <div className='flex items-center justify-between w-full px-2 pb-2 pt-1 border-t border-border/50'>
                        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 w-full">
                            <span className="text-xs font-medium text-muted-foreground mr-1">Duration:</span>
                            {durationOptions.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setDuration(option.value)}
                                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${duration === option.value
                                        ? 'bg-primary text-primary-foreground shadow-sm'
                                        : 'bg-secondary/50 text-secondary-foreground hover:bg-secondary'
                                        }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                            <span className="text-[10px] text-muted-foreground ml-auto hidden sm:inline-block">
                                Est. wait: {durationOptions.find(o => o.value === duration)?.estimate}
                            </span>
                        </div>
                    </div>
                </div>
                {isLoading && (
                    <div className="absolute -bottom-8 left-0 right-0 text-center">
                        <p className="text-xs text-muted-foreground animate-pulse">
                            Curating content and generating audio... (Est: {durationOptions.find(o => o.value === duration)?.estimate})
                        </p>
                    </div>
                )}
            </form>
        </div>
    );
}
