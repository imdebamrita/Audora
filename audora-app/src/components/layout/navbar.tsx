'use client';

import { ThemeToggle } from '@/components/utils/theme-toggle';
import { Button } from '@/components/ui/button';
import { useSession } from '@/lib/auth-client';
import Link from 'next/link';

export function Navbar() {
    const { data: session } = useSession();
    const user = session?.user;

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href="/" className="text-xl font-bold text-foreground hover:text-foreground/80 transition-colors">
                        Audora
                    </Link>
                </div>
                <div className="flex items-center gap-2">
                    {user ? (
                        // Show user info or dashboard link when logged in
                        <Link href="/" passHref>
                            <Button variant="ghost" size="sm">
                                Dashboard
                            </Button>
                        </Link>
                    ) : (
                        // Show sign in/up buttons when not logged in
                        <>
                            <Link href="/sign-in" passHref>
                                <Button variant="ghost" size="sm">
                                    Sign In
                                </Button>
                            </Link>
                            <Link href="/sign-up" passHref>
                                <Button size="sm">
                                    Sign Up
                                </Button>
                            </Link>
                        </>
                    )}
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
