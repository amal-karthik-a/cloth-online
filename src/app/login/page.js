'use client'

import { useState, Suspense, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { login, signup, verifyOtp, resetPassword } from './actions'
import { Loader2, Mail, Lock, User, Phone, MapPin, Calendar, CheckCircle2, AlertCircle, ArrowRight, ShoppingBag, KeyRound } from 'lucide-react'
import { useFormStatus } from 'react-dom'
import { cn } from '@/lib/utils'

function SubmitButton({ text, icon: Icon, className }) {
    const { pending } = useFormStatus()

    return (
        <Button
            type="submit"
            className={cn("w-full relative overflow-hidden group py-6 text-lg font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]", className)}
            disabled={pending}
        >
            <div className="flex items-center justify-center gap-2">
                {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : (Icon && <Icon className="h-5 w-5 transition-transform group-hover:translate-x-1" />)}
                {pending ? 'Processing...' : text}
            </div>
            <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-[-20deg]" />
        </Button>
    )
}

function FormInput({ id, name, label, type = "text", placeholder, icon: Icon, required = true, className }) {
    return (
        <div className={cn("space-y-2", className)}>
            <Label htmlFor={id} className="text-sm font-medium text-muted-foreground ml-1">{label}</Label>
            <div className="relative group">
                {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />}
                <Input
                    id={id}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    required={required}
                    className={cn(
                        "input-premium transition-all border-muted-foreground/20 focus:border-primary/50",
                        Icon ? "pl-10" : "pl-4"
                    )}
                />
            </div>
        </div>
    )
}

function AuthForm() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const error = searchParams.get('error')
    const message = searchParams.get('message')
    const verifyEmail = searchParams.get('verify')

    const [activeTab, setActiveTab] = useState("login")
    const [showReset, setShowReset] = useState(false)

    // Auto switch to register if we just came from a verification step or have a specific message
    useEffect(() => {
        if (verifyEmail) {
            // Stay on current or show OTP
        }
    }, [verifyEmail])

    if (verifyEmail) {
        const isError = !!error
        const isSuccess = message?.toLowerCase().includes('success') || (message?.toLowerCase().includes('great') && !error)

        return (
            <div className="w-full max-w-[450px] animate-in fade-in zoom-in duration-500">
                <Card className="glass-panel border-none rounded-3xl overflow-hidden shadow-2xl">
                    <CardHeader className="space-y-1 pt-8 text-center">
                        <div className={cn(
                            "mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-500 shadow-lg",
                            isError ? "bg-destructive/10 text-destructive scale-110" : "bg-primary/10 text-primary",
                            isSuccess ? "bg-emerald-500/10 text-emerald-500 scale-110 shadow-emerald-500/20" : ""
                        )}>
                            {isError ? <AlertCircle className="w-8 h-8 animate-shake" /> :
                                isSuccess ? <CheckCircle2 className="w-8 h-8 animate-bounce" /> :
                                    <KeyRound className="w-8 h-8 animate-pulse" />}
                        </div>
                        <CardTitle className="text-3xl font-bold">
                            {isSuccess ? "Identity Verified" : "Verify Account"}
                        </CardTitle>
                        <CardDescription className="text-base font-medium">
                            {isSuccess ? (
                                <span className="text-emerald-600">Account Created Successfully!</span>
                            ) : (
                                <>We've sent a 6-digit code to <br /><span className="font-bold text-foreground">{verifyEmail}</span></>
                            )}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4 px-8 pb-10">
                        <form action={verifyOtp} className="space-y-6">
                            <input type="hidden" name="email" value={verifyEmail} />
                            <div className="space-y-4 text-center">
                                <Label htmlFor="token" className="block text-sm font-medium text-muted-foreground">Enter Verification Code</Label>
                                <Input
                                    id="token"
                                    name="token"
                                    type="text"
                                    placeholder="000000"
                                    required
                                    className={cn(
                                        "text-center text-3xl tracking-[0.5em] py-8 border-2 font-mono transition-all duration-300 rounded-2xl",
                                        isError ? "border-destructive ring-destructive/20 ring-4" : "border-primary/20",
                                        isSuccess ? "border-emerald-500 bg-emerald-50/50 ring-emerald-500/20 ring-4" : "focus:border-primary"
                                    )}
                                    maxLength={6}
                                    autoComplete="one-time-code"
                                    autoFocus
                                />
                                {isError && (
                                    <p className="text-destructive text-sm font-bold flex items-center justify-center gap-1 animate-in slide-in-from-top-1">
                                        <AlertCircle className="w-4 h-4" /> Invalid or expired code
                                    </p>
                                )}
                            </div>
                            <SubmitButton
                                text={isSuccess ? "Redirecting..." : "Verify & Complete"}
                                icon={isSuccess ? Loader2 : CheckCircle2}
                                className={cn(
                                    "rounded-2xl transition-all duration-500",
                                    isSuccess ? "bg-emerald-500 hover:bg-emerald-600 scale-95 opacity-80" : ""
                                )}
                                disabled={isSuccess}
                            />
                            {!isSuccess && (
                                <button
                                    type="button"
                                    onClick={() => router.push('/login')}
                                    className="w-full text-center text-sm text-muted-foreground hover:text-primary transition-colors mt-4 flex items-center justify-center gap-1"
                                >
                                    <ArrowRight className="w-4 h-4 rotate-180" /> Change Email
                                </button>
                            )}
                        </form>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side: Brand Story */}
            <div className="hidden lg:flex flex-col space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-float">
                        <ShoppingBag className="w-4 h-4" />
                        <span>Premium Collection 2026</span>
                    </div>
                    <h1 className="text-6xl font-extrabold tracking-tight">
                        Elevate Your <span className="text-gradient">Style</span>
                        <br />With Cloth Online
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                        Experience the pinnacle of fashion. Curated collections, sustainable fabrics, and timeless designs tailored just for you.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-4">
                    {[
                        { label: "Premium Materials", desc: "Italian silk & Organic cotton" },
                        { label: "Global Shipping", desc: "Fast & Tracked delivery" },
                        { label: "24/7 Support", desc: "Always here to help" },
                        { label: "Eco Conscious", desc: "Sustainable fashion" }
                    ].map((feature, i) => (
                        <div key={i} className="space-y-1">
                            <h4 className="font-bold text-foreground">{feature.label}</h4>
                            <p className="text-sm text-muted-foreground">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Side: Auth Forms */}
            <div className="w-full max-w-[500px] lg:max-w-none justify-self-center lg:justify-self-end w-full animate-in fade-in slide-in-from-right-8 duration-700">
                {error && (
                    <div className="mb-6 bg-destructive/10 text-destructive p-4 rounded-xl flex items-center gap-3 border border-destructive/20 animate-in shake duration-500">
                        <AlertCircle className="h-5 w-5 shrink-0" />
                        <p className="text-sm font-semibold">{error}</p>
                    </div>
                )}

                {message && (
                    <div className="mb-6 bg-emerald-500/10 text-emerald-600 p-4 rounded-xl flex items-center gap-3 border border-emerald-500/20 animate-in slide-in-from-top-4">
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <p className="text-sm font-semibold">{message}</p>
                    </div>
                )}

                {!showReset ? (
                    <Tabs defaultValue="login" value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-2 p-1.5 bg-muted/50 rounded-2xl mb-8">
                            <TabsTrigger value="login" className="rounded-xl py-3 text-base">Login</TabsTrigger>
                            <TabsTrigger value="signup" className="rounded-xl py-3 text-base">Register</TabsTrigger>
                        </TabsList>

                        <TabsContent value="login">
                            <Card className="glass-panel border-none rounded-3xl overflow-hidden shadow-2xl">
                                <CardHeader className="space-y-1 pt-8">
                                    <CardTitle className="text-3xl font-bold text-center">Welcome Back</CardTitle>
                                    <CardDescription className="text-center text-base">Enter your details to access your wardrobe</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-4 px-8 pb-10">
                                    <form action={login} className="space-y-6">
                                        <FormInput id="email" name="email" label="Account Email" type="email" placeholder="name@luxury.com" icon={Mail} />

                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between px-1">
                                                <Label htmlFor="password" title="password" className="text-sm font-medium text-muted-foreground">Security Password</Label>
                                                <button
                                                    type="button"
                                                    onClick={() => setShowReset(true)}
                                                    className="text-xs text-primary font-bold hover:underline"
                                                >
                                                    Forgot?
                                                </button>
                                            </div>
                                            <div className="relative group">
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                                                <Input id="password" name="password" type="password" required className="input-premium pl-10 border-muted-foreground/20" />
                                            </div>
                                        </div>

                                        <SubmitButton text="Sign In Securely" icon={ArrowRight} />
                                    </form>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="signup">
                            <Card className="glass-panel border-none rounded-3xl overflow-hidden shadow-2xl lg:w-[650px] lg:-translate-x-[75px] transition-all">
                                <CardHeader className="space-y-1 pt-8">
                                    <CardTitle className="text-3xl font-bold text-center">Join the Elite</CardTitle>
                                    <CardDescription className="text-center text-base">A few steps away from your premium membership</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-4 px-8 pb-10">
                                    <form action={signup} className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormInput id="full_name" name="full_name" label="Full Name" placeholder="Alex Sterling" icon={User} />
                                            <FormInput id="phone" name="phone" label="Phone Number" placeholder="+123 456 7890" icon={Phone} />
                                        </div>

                                        <FormInput id="signup-email" name="email" label="Contact Email" type="email" placeholder="alex@sterling.com" icon={Mail} />

                                        <FormInput id="signup-password" name="password" label="Secure Password" type="password" icon={Lock} />

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <FormInput id="address" name="address" label="Home Address" placeholder="Suite 42, Park Ave" icon={MapPin} className="md:col-span-2" />
                                            <FormInput id="pincode" name="pincode" label="Zip Code" placeholder="10001" />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <FormInput id="landmark" name="landmark" label="Nearby Landmark" placeholder="Empire State" className="md:col-span-1" />
                                            <div className="space-y-2">
                                                <Label htmlFor="dob" className="text-sm font-medium text-muted-foreground ml-1">Date of Birth</Label>
                                                <div className="relative group">
                                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                                                    <Input id="dob" name="dob" type="date" required className="input-premium pl-10 border-muted-foreground/20" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="gender" className="text-sm font-medium text-muted-foreground ml-1">Gender</Label>
                                                <select id="gender" name="gender" className="flex h-10 w-full rounded-md border border-muted-foreground/20 bg-background/50 px-3 py-2 text-sm ring-offset-background focus:ring-2 focus:ring-primary/20 transition-all outline-none">
                                                    <option value="male">Male</option>
                                                    <option value="female">Female</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </div>
                                        </div>

                                        <input type="hidden" name="user_type" value="customer" />
                                        <input type="hidden" name="coordinates" value="{}" />

                                        <div className="pt-4">
                                            <SubmitButton text="Create Official Account" icon={CheckCircle2} />
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                ) : (
                    <Card className="glass-panel border-none rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
                        <CardHeader className="space-y-1 pt-8">
                            <CardTitle className="text-3xl font-bold text-center">Reset Access</CardTitle>
                            <CardDescription className="text-center text-base">Enter your email to receive recovery instructions</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-4 px-8 pb-10">
                            <form action={resetPassword} className="space-y-6">
                                <FormInput id="reset-email" name="email" label="Account Email" type="email" placeholder="recovery@luxury.com" icon={Mail} />
                                <SubmitButton text="Send Recovery Link" icon={KeyRound} />
                                <button
                                    type="button"
                                    onClick={() => setShowReset(false)}
                                    className="w-full text-center text-sm text-muted-foreground hover:text-primary transition-colors"
                                >
                                    Remembered your password? Login
                                </button>
                            </form>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    )
}

export default function LoginPage() {
    return (
        <div className="min-h-screen w-full flex items-center justify-center premium-bg py-12 px-4 sm:px-6 lg:px-8 bg-background overflow-x-hidden">
            {/* Background decoration */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[120px]" />
            </div>

            <Suspense fallback={<div className="flex h-screen w-full items-center justify-center bg-background"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>}>
                <AuthForm />
            </Suspense>
        </div>
    )
}
