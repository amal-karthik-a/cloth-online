'use client'

import { useCart } from "@/context/CartContext"

export default function AddToCartButton({ product }) {
    const { addItem } = useCart()

    return (
        <button
            onClick={() => addItem(product)}
            className="w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 rounded-md font-medium transition-colors"
        >
            Add to Cart
        </button>
    )
}
