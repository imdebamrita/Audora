// import { SignUp } from '@clerk/nextjs';
// import { ThemeToggle } from '@/components/utils/theme-toggle';

// export default function Page() {
//     return (
//         <div className="flex items-center justify-center min-h-screen bg-background">
//             {/* Theme toggle in top right */}
//             <div className="absolute top-4 right-4">
//                 <ThemeToggle />
//             </div>

//             <SignUp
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
import { useRouter } from 'next/navigation'
import { signUp, signIn } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Navbar } from '@/components/layout/navbar'
import { Github, Mail } from 'lucide-react'
import Link from 'next/link'

// Zod schema for form validation
const signUpSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be less than 50 characters'),
    email: z.email('Please enter a valid email address'),
    password: z.string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one lowercase letter, one uppercase letter, and one number')
})

type SignUpFormData = z.infer<typeof signUpSchema>

export default function SignUpPage() {
    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)
    const router = useRouter()

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm<SignUpFormData>({
        resolver: zodResolver(signUpSchema)
    })

    const handleEmailSignUp = async (formData: SignUpFormData) => {
        setLoading(true)
        setServerError(null)
        setSuccessMessage(null)

        try {
            const { data, error } = await signUp.email({
                email: formData.email,
                password: formData.password,
                name: formData.name
            })

            if (error) {
                setServerError(error.message || 'An error occurred during sign up')
                return
            }

            if (data) {
                setSuccessMessage('Account created successfully! Redirecting...')
                reset()
                // Redirect to home page after successful signup
                setTimeout(() => {
                    router.push('/')
                }, 1000)
            }
        } catch (err) {
            console.error("Sign up failed:", err)
            setServerError('An unexpected error occurred. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="flex items-center justify-center min-h-screen bg-background pt-16">
                <Card className="w-full max-w-md p-8 gap-4">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold mb-2">Create account</h1>
                        <p className="text-muted-foreground">Get started with your free account</p>
                    </div>

                    {serverError && (
                        <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                            <p className="text-sm text-destructive">{serverError}</p>
                        </div>
                    )}

                    {successMessage && (
                        <div className="p-3 bg-green-50/10 border border-green-200/20 rounded-md">
                            <p className="text-sm text-green-400">{successMessage}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit(handleEmailSignUp)} className="space-y-2">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <div className='space-y-1'>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    {...register('name')}
                                    className={errors.name ? 'border-destructive' : ''}
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive">{errors.name.message}</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <div className='space-y-1'>

                                <Input
                                    id="email"
                                    type="text"
                                    placeholder="Enter your email"
                                    {...register('email')}
                                    className={errors.email ? 'border-destructive' : ''}
                                />
                                {errors.email && (
                                    <p className="text-xs text-destructive">{errors.email.message}</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className='space-y-1'>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Create a password"
                                    {...register('password')}
                                    className={errors.password ? 'border-destructive' : ''}
                                />
                                {errors.password && (
                                    <p className="text-xs text-destructive">{errors.password.message}</p>
                                )}
                            </div>
                        </div>

                        <Button type="submit" className="mt-4 w-full h-8 cursor-pointer" disabled={loading}>
                            {loading ? 'Creating account...' : 'Sign Up'}
                        </Button>
                    </form>

                    <div className="text-center text-sm">
                        Already have an account?{" "}
                        <Link href="/sign-in" className="font-medium text-primary hover:text-primary/80">
                            Sign in
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    )
}