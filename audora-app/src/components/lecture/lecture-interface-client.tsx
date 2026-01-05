// 'use client';

// import { useState, useRef } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Textarea } from '@/components/ui/textarea';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Progress } from '@/components/ui/progress';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { createLecture } from '@/lib/actions/lecture/create';
// import { Upload, Send, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { CreateLecture } from '@/components/lecture/create-lecture';

interface LectureInterfaceClientProps {
    initialLectures: any[];
}

export function LectureInterfaceClient({ initialLectures }: LectureInterfaceClientProps) {
    // const [topic, setTopic] = useState('');
    // const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    // const [isGenerating, setIsGenerating] = useState(false);
    // const [currentLecture, setCurrentLecture] = useState<any>(null);
    // const [isPlaying, setIsPlaying] = useState(false);
    // const [progress, setProgress] = useState(0);
    // const [volume, setVolume] = useState(1);
    // const [isMuted, setIsMuted] = useState(false);

    // const fileInputRef = useRef<HTMLInputElement>(null);
    // const audioRef = useRef<HTMLAudioElement>(null);

    // const handleGenerate = async () => {
    //     if (!topic.trim() && !uploadedFile) return;

    //     setIsGenerating(true);
    //     try {
    //         const result = await createLecture({

    //             topic: topic || uploadedFile?.name || 'Uploaded Content',
    //             chunks: 5,
    //             fileContent: uploadedFile ? await uploadedFile.text() : undefined
    //         });

    //         if (result.success) {
    //             // Simulate processing and setting current lecture
    //             setCurrentLecture({
    //                 id: result.data.id,
    //                 topic: result.data.topic,
    //                 status: 'processing',
    //                 transcript: 'Generating transcript...',
    //                 audioUrl: null
    //             });

    //             // Simulate processing completion after 3 seconds
    //             setTimeout(() => {
    //                 setCurrentLecture((prev: any) => ({
    //                     ...prev,
    //                     status: 'done',
    //                     transcript: generateMockTranscript(result.data.topic),
    //                     audioUrl: '/mock-audio.mp3' // Mock audio URL
    //                 }));
    //             }, 3000);
    //         }
    //     } catch (error) {
    //         console.error('Error generating lecture:', error);
    //     } finally {
    //         setIsGenerating(false);
    //     }
    // };

    // const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    //     const file = event.target.files?.[0];
    //     if (file && file.type === 'text/plain') {
    //         setUploadedFile(file);
    //         setTopic('');
    //     }
    // };

    // const togglePlay = () => {
    //     if (audioRef.current) {
    //         if (isPlaying) {
    //             audioRef.current.pause();
    //         } else {
    //             audioRef.current.play();
    //         }
    //         setIsPlaying(!isPlaying);
    //     }
    // };

    // const toggleMute = () => {
    //     if (audioRef.current) {
    //         audioRef.current.muted = !isMuted;
    //         setIsMuted(!isMuted);
    //     }
    // };

    // const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    //     const newVolume = parseFloat(event.target.value);
    //     setVolume(newVolume);
    //     if (audioRef.current) {
    //         audioRef.current.volume = newVolume;
    //     }
    // };

    return (
        <div className="flex justify-center items-start h-full w-full">
            <div className="w-full flex flex-col justify-start items-center mt-32 overflow-auto space-y-6">
                <h1 className='text-3xl mb-10 font-bold text-accent-foreground'>Create a New Lecture</h1>
                <CreateLecture />

                {/* Content Section */}
                {/* {currentLecture && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">{currentLecture.topic}</CardTitle>
                                {currentLecture.status === 'processing' && (
                                    <Progress value={33} className="w-full" />
                                )}
                            </CardHeader>
                            <CardContent>
                                <ScrollArea className="h-[300px] w-full">
                                    <div className="prose prose-sm max-w-none dark:prose-invert">
                                        <p className="whitespace-pre-wrap">{currentLecture.transcript}</p>
                                    </div>
                                </ScrollArea>
                            </CardContent>
                        </Card>
                    )} */}
            </div>

            {/* Audio Player */}
            {/* {currentLecture?.audioUrl && (
                <div className="h-20 bg-card border-t border-border p-4">
                    <div className="flex items-center gap-4 max-w-2xl mx-auto">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={togglePlay}
                            className="h-12 w-12 rounded-full"
                        >
                            {isPlaying ? (
                                <Pause className="h-5 w-5" />
                            ) : (
                                <Play className="h-5 w-5" />
                            )}
                        </Button>

                        <div className="flex-1">
                            <div className="text-sm font-medium truncate">{currentLecture.topic}</div>
                            <div className="text-xs text-muted-foreground">Lecture Audio</div>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={toggleMute}
                                className="h-8 w-8 p-0"
                            >
                                {isMuted ? (
                                    <VolumeX className="h-4 w-4" />
                                ) : (
                                    <Volume2 className="h-4 w-4" />
                                )}
                            </Button>

                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                                value={volume}
                                onChange={handleVolumeChange}
                                className="w-20"
                            />
                        </div>

                        <audio
                            ref={audioRef}
                            src={currentLecture.audioUrl}
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                            onTimeUpdate={(e) => {
                                const audio = e.target as HTMLAudioElement;
                                const progress = (audio.currentTime / audio.duration) * 100;
                                setProgress(progress);
                            }}
                        />
                    </div>
                </div>
            )} */}
        </div>
    );
}
