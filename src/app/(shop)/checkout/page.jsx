'use client'

import { useCart } from "@/context/CartContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CheckoutPage() {
    const { total } = useCart()

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>
            <div className="max-w-xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle>Payment Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-4 bg-muted rounded-md text-center">
                            This is a demo store. No real payments are processed.
                        </div>
                        <div className="border-t pt-4 flex justify-between font-bold">
                            <span>Total to Pay</span>
                            <span>${total}</span>
                        </div>
                        <button className="w-full bg-primary text-primary-foreground h-11 rounded-md font-medium">
                            Place Mock Order
                        </button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
