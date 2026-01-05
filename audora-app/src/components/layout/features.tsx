import { Badge } from '@/components/ui/badge';

export function Features() {
    const features = [
        {
            icon: (
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
            ),
            title: "AI-Powered",
            description: "Advanced AI technology for accurate transcription",
            badge: "Latest"
        },
        {
            icon: (
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: "Fast Processing",
            description: "Quick turnaround time for your audio files",
            badge: "Fast"
        },
        {
            icon: (
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            title: "Secure",
            description: "Your data is protected with enterprise-grade security",
            badge: "Secure"
        }
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h2 className="text-2xl font-semibold text-foreground mb-4">
                    Capabilities
                </h2>
                <p className="text-muted-foreground">
                    Everything you need for professional audio transcription
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                    <div key={index} className="group p-6 bg-card border border-border rounded-lg hover:shadow-md transition-all duration-200">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                                {feature.icon}
                            </div>
                            <Badge variant="secondary" className="text-xs">
                                {feature.badge}
                            </Badge>
                        </div>
                        <h3 className="font-semibold mb-2 text-card-foreground">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}