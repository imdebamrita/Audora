export default function Loading() {
    return (
        <div className="flex h-screen bg-background">
            {/* Sidebar skeleton */}
            <div className="w-64 bg-card border-r border-border animate-pulse">
                <div className="p-4">
                    <div className="h-10 bg-muted rounded"></div>
                </div>
                <div className="px-4 space-y-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-8 bg-muted rounded"></div>
                    ))}
                </div>
                <div className="p-4 mt-4">
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="space-y-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="h-12 bg-muted rounded"></div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main content skeleton */}
            <div className="flex-1 animate-pulse">
                <div className="p-6">
                    <div className="max-w-2xl mx-auto space-y-6">
                        <div className="h-48 bg-muted rounded"></div>
                        <div className="h-64 bg-muted rounded"></div>
                    </div>
                </div>
                <div className="h-20 bg-muted border-t"></div>
            </div>
        </div>
    );
}
