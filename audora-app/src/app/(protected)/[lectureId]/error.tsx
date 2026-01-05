"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
    return (
        <div className="max-w-2xl mx-auto px-4 pt-20 text-center">
            <h2 className="text-xl font-semibold">Something went wrong</h2>
            <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
            <button
                onClick={() => reset()}
                className="mt-6 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
            >
                Try again
            </button>
        </div>
    );
}

