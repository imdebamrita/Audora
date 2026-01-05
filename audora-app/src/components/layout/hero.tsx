import Link from "next/link";
import { Button } from '@/components/ui/button';

export function Hero() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-4xl mx-auto px-4 text-center">
            <div className="mb-8">
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                    Welcome to <span className="text-primary">Audora</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Your AI-powered lecture generation platform. Transform any topic into engaging audio lectures with intelligent content creation.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button
                    asChild
                    size="lg"
                    className="font-semibold"
                >
                    <Link href="/sign-up">
                        Get Started
                    </Link>
                </Button>
                <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="font-semibold"
                >
                    <Link href="/sign-in">
                        Sign In
                    </Link>
                </Button>
            </div>

            {/* Demo prompt examples */}
            <div className="w-full max-w-2xl">
                <p className="text-sm text-muted-foreground mb-4">Try creating lectures on:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 bg-card border border-border rounded-lg text-left">
                        <p className="text-sm">"Explain quantum physics basics"</p>
                    </div>
                    <div className="p-3 bg-card border border-border rounded-lg text-left">
                        <p className="text-sm">"History of artificial intelligence"</p>
                    </div>
                    <div className="p-3 bg-card border border-border rounded-lg text-left">
                        <p className="text-sm">"Introduction to financial markets"</p>
                    </div>
                    <div className="p-3 bg-card border border-border rounded-lg text-left">
                        <p className="text-sm">"Climate change and sustainability"</p>
                    </div>
                </div>
            </div>
        </div>
    );
}