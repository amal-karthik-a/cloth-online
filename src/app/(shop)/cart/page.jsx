'use client'

import { useCart } from "@/context/CartContext"
import Link from 'next/link'
import { Card, CardContent } from "@/components/ui/card"
import { Trash2, Plus, Minus } from 'lucide-react'

export default function CartPage() {
    const { items, removeItem, updateQuantity, total } = useCart()

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-24 text-center">
                <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
                <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
                <Link href="/products" className="inline-flex items-center justify-center h-10 px-8 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90">
                    Start Shopping
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                        <Card key={item.id}>
                            <CardContent className="p-4 flex gap-4">
                                <div className="h-24 w-24 bg-muted rounded-md overflow-hidden flex-shrink-0">
                                    {item.images?.[0] && <img src={item.images[0]} className="w-full h-full object-cover" />}
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="flex justify-between">
                                        <h3 className="font-semibold">{item.title}</h3>
                                        <p className="font-bold">${item.price * item.quantity}</p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 border rounded-md p-1">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-muted rounded"><Minus className="h-4 w-4" /></button>
                                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-muted rounded"><Plus className="h-4 w-4" /></button>
                                        </div>
                                        <button onClick={() => removeItem(item.id)} className="text-destructive hover:text-destructive/80">
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <div>
                    <Card>
                        <CardContent className="p-6 space-y-4">
                            <h3 className="font-semibold text-lg">Order Summary</h3>
                            <div className="flex justify-between text-sm">
                                <span>Subtotal</span>
                                <span>${total}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="border-t pt-4 flex justify-between font-bold">
                                <span>Total</span>
                                <span>${total}</span>
                            </div>
                            <Link href="/checkout" className="w-full inline-flex items-center justify-center h-11 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 mt-4">
                                Proceed to Checkout
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
