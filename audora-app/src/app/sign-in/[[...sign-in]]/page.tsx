// import { SignIn } from '@clerk/nextjs';
// import { ThemeToggle } from '@/components/utils/theme-toggle';

// export default function Page() {
//     return (
//         <div className="flex items-center justify-center min-h-screen bg-background">
//             {/* Theme toggle in top right */}
//             <div className="absolute top-4 right-4">
//                 <ThemeToggle />
//             </div>

//             <SignIn
//                 appearance={{
//                     elements: {
//                         formButtonPrimary:
//                             "bg-primary hover:bg-primary/90 text-primary-foreground text-sm normal-case",
//                         card: "bg-card border-border",
//                         headerTitle: "text-card-foreground",
//                         headerSubtitle: "text-muted-foreground",
//                         socialButtonsBlockButton: "border-border text-card-foreground hover:bg-accent hover:text-accent-foreground",
//                         formFieldLabel: "text-card-foreground",
//                         formFieldInput: "border-border bg-background text-foreground",
//                         footerActionLink: "text-primary hover:text-primary/80",
//                     },
//                 }}
//             />
//         </div>
//     );
// }


"use client"
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { signIn } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Navbar } from '@/components/layout/navbar'
import { Github, Mail } from 'lucide-react'
import Link from 'next/link'

// Zod schema for form validation
const signInSchema = z.object({
    email: z.email('Please enter a valid email address'),
    password: z.string().min(1, 'Password is required')
})

type SignInFormData = z.infer<typeof signInSchema>

export default function SignInPage() {
    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignInFormData>({
        resolver: zodResolver(signInSchema)
    })

    const handleEmailSignIn = async (formData: SignInFormData) => {
        setLoading(true)
        setServerError(null)

        try {
            const result = await signIn.email({
                email: formData.email,
                password: formData.password,
                callbackURL: "/"
            })

            if (result.error) {
                setServerError(result.error.message || 'Invalid email or password')
                return
            }

            // Successful sign in - user will be redirected automatically
        } catch (err: any) {
            console.error("Sign in failed:", err)
            setServerError(err?.message || 'An unexpected error occurred. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="flex items-center justify-center min-h-screen bg-background pt-16">
                <Card className="w-full max-w-md p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
                        <p className="text-muted-foreground">Sign in to your account</p>
                    </div>

                    {serverError && (
                        <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                            <p className="text-sm text-destructive">{serverError}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit(handleEmailSignIn)} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                {...register('email')}
                                className={errors.email ? 'border-destructive' : ''}
                            />
                            {errors.email && (
                                <p className="text-sm text-destructive">{errors.email.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                {...register('password')}
                                className={errors.password ? 'border-destructive' : ''}
                            />
                            {errors.password && (
                                <p className="text-sm text-destructive">{errors.password.message}</p>
                            )}
                        </div>

                        <Button type="submit" className="w-full h-10" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm">
                        Don't have an account?{" "}
                        <Link href="/sign-up" className="font-medium text-primary hover:text-primary/80">
                            Sign up
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    )
}