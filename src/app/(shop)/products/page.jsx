import { createClient } from '@/utils/supabase/server'
import ProductCard from '@/components/shop/ProductCard'

export default async function ProductsPage({ searchParams }) {
    const supabase = await createClient()
    const category = searchParams?.category

    let query = supabase.from('products').select('*')

    // if (category) { ... } // Filter logic later

    const { data: products } = await query

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex items-baseline justify-between mb-8 border-b pb-4">
                <h1 className="text-3xl font-bold tracking-tight">
                    {category ? `${category.charAt(0).toUpperCase() + category.slice(1)}` : 'All Products'}
                </h1>
                <div className="text-sm text-muted-foreground">
                    {products?.length || 0} Products
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {products?.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {(!products || products.length === 0) && (
                <div className="text-center py-24 text-muted-foreground">
                    <p className="text-lg">No products found.</p>
                </div>
            )}
        </div>
    )
}
