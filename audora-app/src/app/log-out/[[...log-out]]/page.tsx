"use client"

import { useEffect } from 'react'
import { useSession, signOut } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'

export default function LogoutPage() {
    const { data: session, isPending } = useSession()
    const router = useRouter()

    useEffect(() => {
        const handleLogout = async () => {
            // If user is logged in, sign them out
            if (session?.user) {
                try {
                    await signOut()
                    // Redirect to homepage after successful logout
                    router.push('/')
                } catch (error) {
                    console.error('Logout failed:', error)
                    // Still redirect to homepage even if logout fails
                    router.push('/')
                }
            } else {
                // If user is not logged in, redirect to homepage immediately
                router.push('/')
            }
        }

        // Only run the logout process if we're not still loading session data
        if (!isPending) {
            handleLogout()
        }
    }, [session, isPending, router])

    // Show loading state while processing logout
    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md p-8 text-center">
                <div className="space-y-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    <h1 className="text-xl font-semibold">
                        {isPending ? 'Checking session...' : 'Signing you out...'}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Please wait while we redirect you to the homepage.
                    </p>
                </div>
            </Card>
        </div>
    )
}
