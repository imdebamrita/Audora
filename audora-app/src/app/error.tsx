'use client';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="flex h-screen items-center justify-center bg-background">
            <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold text-foreground">Something went wrong!</h2>
                <p className="text-muted-foreground">
                    There was an error loading your dashboard.
                </p>
                <button
                    onClick={reset}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                    Try again
                </button>
            </div>
        </div>
    );
}
