'use client'

import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext({})

export function CartProvider({ children }) {
    const [items, setItems] = useState([])
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        const saved = localStorage.getItem('cart')
        if (saved) setItems(JSON.parse(saved))
    }, [])

    useEffect(() => {
        if (mounted) {
            localStorage.setItem('cart', JSON.stringify(items))
        }
    }, [items, mounted])

    const addItem = (product) => {
        setItems(current => {
            const existing = current.find(item => item.id === product.id)
            if (existing) {
                return current.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }
            return [...current, { ...product, quantity: 1 }]
        })
    }

    const removeItem = (id) => {
        setItems(current => current.filter(item => item.id !== id))
    }

    const updateQuantity = (id, quantity) => {
        if (quantity < 1) {
            removeItem(id)
            return
        }
        setItems(current =>
            current.map(item =>
                item.id === id ? { ...item, quantity } : item
            )
        )
    }

    const clearCart = () => setItems([])

    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)
