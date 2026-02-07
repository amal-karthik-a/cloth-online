'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createProduct(formData) {
    const supabase = await createClient()

    const title = formData.get('title')
    const description = formData.get('description')
    const price = parseFloat(formData.get('price'))
    const stock = parseInt(formData.get('stock'))
    const imageUrl = formData.get('image_url') // Simple URL input for now

    if (!title || !price) {
        return { error: 'Missing required fields' }
    }

    const { error } = await supabase
        .from('products')
        .insert({
            title,
            description,
            price,
            stock,
            images: imageUrl ? [imageUrl] : [],
        })

    if (error) {
        console.error(error)
        return { error: error.message }
    }

    revalidatePath('/admin/products')
    redirect('/admin/products')
}
