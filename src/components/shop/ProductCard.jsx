'use client'

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useCart } from "@/context/CartContext"
import Link from 'next/link'

export default function ProductCard({ product }) {
    const { addItem } = useCart()

    return (
        <Card className="overflow-hidden transition-all hover:shadow-lg h-full flex flex-col">
            <Link href={`/product/${product.id}`} className="block relative aspect-square bg-muted">
                {product.images?.[0] ? (
                    <img
                        src={product.images[0]}
                        alt={product.title}
                        className="object-cover w-full h-full transition-transform hover:scale-105"
                    />
                ) : (
                    <div className="flex items-center justify-center w-full h-full text-muted-foreground">
                        No Image
                    </div>
                )}
            </Link>

            <CardHeader className="p-4">
                <div className="flex justify-between items-start gap-2">
                    <CardTitle className="text-lg line-clamp-1">{product.title}</CardTitle>
                    <span className="font-bold whitespace-nowrap">${product.price}</span>
                </div>
            </CardHeader>

            <CardContent className="p-4 pt-0 flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {product.description}
                </p>
            </CardContent>

            <CardFooter className="p-4 pt-0">
                <button
                    onClick={() => addItem(product)}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                    Add to Cart
                </button>
            </CardFooter>
        </Card>
    )
}
