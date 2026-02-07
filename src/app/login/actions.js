'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData) {
    const supabase = await createClient()
    const email = formData.get('email')
    const password = formData.get('password')

    if (!email || !password) {
        return redirect('/login?error=Email and password are required')
    }

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        console.error('Login error:', error.message)
        return redirect(`/login?error=${encodeURIComponent(error.message)}`)
    }

    revalidatePath('/', 'layout')
    return redirect('/')
}

export async function signup(formData) {
    const supabase = await createClient()
    const email = formData.get('email')
    const password = formData.get('password')

    // Basic required check
    if (!email || !password) {
        return redirect('/login?error=Missing required fields')
    }

    // Prepare signup data
    const data = {
        email,
        password,
        options: {
            data: {
                full_name: formData.get('full_name'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                pincode: formData.get('pincode'),
                landmark: formData.get('landmark'),
                dob: formData.get('dob'),
                gender: formData.get('gender'),
                user_type: formData.get('user_type') || 'customer',
                coordinates: formData.get('coordinates') || '{}',
            },
        },
    }

    const { data: signUpData, error } = await supabase.auth.signUp(data)

    if (error) {
        console.error('Signup error:', error.message)
        return redirect(`/login?error=${encodeURIComponent(error.message)}`)
    }

    // Check if user already exists (identities will be empty if email exists and is confirmed)
    if (signUpData.user && (!signUpData.user.identities || signUpData.user.identities.length === 0)) {
        return redirect(`/login?error=${encodeURIComponent('An account with this email already exists inside our application. Please login instead.')}`)
    }

    // Success - user needs to verify email.
    return redirect(`/login?message=Great! Verification code sent to ${email}&verify=${encodeURIComponent(email)}`)
}

export async function verifyOtp(formData) {
    const supabase = await createClient()
    const email = formData.get('email')
    const token = formData.get('token') // The 6 digit code

    if (!email || !token) {
        return redirect('/login?error=Token is required')
    }

    const { error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: 'signup' // or 'email' depending on how it was sent
    })

    if (error) {
        console.error('OTP error:', error.message)
        return redirect(`/login?error=${encodeURIComponent(error.message)}&verify=${encodeURIComponent(email)}`)
    }

    revalidatePath('/', 'layout')
    return redirect('/login?message=Account Created Successfully. You can now login.')
}

export async function resetPassword(formData) {
    const supabase = await createClient()
    const email = formData.get('email')

    if (!email) {
        return redirect('/login?error=Email is required for reset')
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/update-password`,
    })

    if (error) {
        console.error('Reset error:', error.message)
        return redirect(`/login?error=${encodeURIComponent(error.message)}`)
    }

    return redirect('/login?message=Password reset link sent to your email')
}

export async function signOut() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    revalidatePath('/', 'layout')
    return redirect('/')
}
