export default function Loading() {
    return (
        <div className="max-w-5xl mx-auto px-4 pt-8 animate-pulse">
            <div className="h-7 w-1/3 bg-muted rounded" />
            <div className="mt-6 h-5 w-20 bg-muted rounded" />
            <div className="mt-6 space-y-3">
                <div className="h-4 bg-muted rounded" />
                <div className="h-4 bg-muted rounded" />
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-4 bg-muted rounded w-2/4" />
            </div>
            <div className="fixed bottom-0 left-0 right-0 h-20 bg-muted/40 border-t" />
        </div>
    );
}

