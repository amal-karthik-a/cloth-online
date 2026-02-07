import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import AddToCartButton from '@/components/shop/AddToCartButton'

export default async function ProductPage({ params }) {
    const supabase = await createClient()
    const { id } = params // Next.js 15: params might be promise? 
    // Actually in Next 15, params is a Promise. I should await it if I were strictly following RC, 
    // but in 14 it's object. Next 16 might require await.
    // I'll assume current Next 16 requires await params if accessed. 
    // Wait, params is available as prop. 
    // Let's await params just to be safe for 15+? Or just access property.
    // Next.js 15 breaking change: dynamic APIs are async.
    // I will await params. (If it's an object it resolves immediately).
    const { id: productId } = await params

    const { data: product } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('id', productId)
        .single()

    if (!product) {
        return notFound()
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                    <div className="aspect-square bg-muted rounded-lg overflow-hidden border">
                        {product.images?.[0] ? (
                            <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
                        ) : (
                            <div className="flex items-center justify-center h-full text-muted-foreground">No Image</div>
                        )}
                    </div>
                </div>

                <div className="space-y-8">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight mb-4">{product.title}</h1>
                        <p className="text-3xl font-bold">${product.price}</p>
                    </div>
                    <div className="prose prose-sm dark:prose-invert">
                        <p>{product.description}</p>
                    </div>
                    <div className="pt-8 border-t">
                        <AddToCartButton product={product} />
                    </div>
                </div>
            </div>
        </div>
    )
}
