import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { Plus, MoreHorizontal } from 'lucide-react'

export default async function ProductsPage() {
    const supabase = await createClient()
    const { data: products } = await supabase.from('products').select('*').order('created_at', { ascending: false })

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Products</h2>
                <Link href="/admin/products/new" className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md inline-flex items-center text-sm font-medium">
                    <Plus className="mr-2 h-4 w-4" /> Add Product
                </Link>
            </div>

            <div className="rounded-md border bg-card text-card-foreground shadow-sm">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b">
                            <th className="h-12 px-4 text-left font-medium">Name</th>
                            <th className="h-12 px-4 text-left font-medium">Price</th>
                            <th className="h-12 px-4 text-left font-medium">Stock</th>
                            <th className="h-12 px-4 text-right font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products?.map((product) => (
                            <tr key={product.id} className="border-b hover:bg-muted/50">
                                <td className="p-4 font-medium">{product.title}</td>
                                <td className="p-4">${product.price}</td>
                                <td className="p-4">{product.stock}</td>
                                <td className="p-4 text-right">
                                    <button className="p-2 hover:bg-muted rounded-full">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {(!products || products.length === 0) && (
                            <tr><td colSpan={4} className="p-4 text-center text-muted-foreground">No products found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
