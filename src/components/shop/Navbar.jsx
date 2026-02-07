'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, User, Search, Menu, X, ArrowRight } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { ModeToggle } from '@/components/mode-toggle'

import { signOut } from '@/app/login/actions'

export default function Navbar({ user }) {
    const { items } = useCart()
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const fullName = user?.user_metadata?.full_name || user?.email?.split('@')[0]

    // Close menu when resizing to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsMenuOpen(false)
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <header className="sticky top-0 z-50 w-full glass-nav transition-all duration-300">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-primary/10 shadow-sm">
                            <img src="/logo.jpg" alt="Ferah Fashion" className="h-full w-full object-cover" />
                        </div>
                        <span className="font-extrabold text-2xl tracking-tight hidden sm:inline-block bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                            Ferah Fashion
                        </span>
                    </Link>
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
                        <Link href="/" className="nav-link hover:text-primary">Home</Link>
                        <Link href="/products" className="nav-link hover:text-primary">Shop</Link>
                        <Link href="/products?category=dresses" className="nav-link hover:text-primary">Dresses</Link>
                        <Link href="/products?category=new" className="nav-link hover:text-primary">New Arrivals</Link>
                    </nav>
                </div>

                <div className="flex items-center gap-3">
                    <button className="icon-btn hidden sm:block">
                        <Search className="h-5 w-5" />
                    </button>

                    <Link href="/cart" className="icon-btn relative group">
                        <ShoppingCart className="h-5 w-5 group-hover:text-primary transition-colors" />
                        {itemCount > 0 && (
                            <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center animate-in zoom-in">
                                {itemCount}
                            </span>
                        )}
                    </Link>

                    <ModeToggle />

                    <div className="hidden md:flex items-center">
                        {user ? (
                            <div className="flex items-center gap-2 ml-4">
                                <div className="user-card-glass px-4 py-1.5 rounded-full flex items-center gap-3 transition-all hover:scale-[1.02] cursor-default">
                                    <div className="p-1.5 bg-primary/10 rounded-full">
                                        <User className="h-4 w-4 text-primary" />
                                    </div>
                                    <div className="flex flex-col items-start mr-1">
                                        <span className="text-xs font-bold leading-tight truncate max-w-[100px]">{fullName}</span>
                                        <button
                                            onClick={() => signOut()}
                                            className="text-[10px] font-semibold text-red-500 hover:text-red-600 transition-colors uppercase tracking-wide"
                                        >
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <Link href="/login" className="icon-btn ml-2">
                                <User className="h-5 w-5" />
                            </Link>
                        )}
                    </div>

                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="md:hidden icon-btn ml-1"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Mobile Menu Sidebar */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-[100] md:hidden">
                    {/* Overlay */}
                    <div
                        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300"
                        onClick={() => setIsMenuOpen(false)}
                    />

                    {/* Sidebar Content */}
                    <div className="absolute top-0 right-0 h-full w-[280px] bg-background border-l shadow-2xl animate-in slide-in-from-right duration-500 glass-panel flex flex-col">
                        <div className="p-4 flex items-center justify-between border-b">
                            <span className="font-bold text-lg">Menu</span>
                            <button
                                onClick={() => setIsMenuOpen(false)}
                                className="p-2 hover:bg-muted rounded-full transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
                            {/* User Account Section in Sidebar */}
                            <div className="space-y-4">
                                <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground ml-1">Account</p>
                                {user ? (
                                    <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 flex items-center gap-4 animate-in zoom-in-95 duration-300">
                                        <div className="h-12 w-12 bg-primary/20 rounded-full flex items-center justify-center border-2 border-primary/20 shadow-inner">
                                            <User className="h-6 w-6 text-primary" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold truncate">{fullName}</p>
                                            <button
                                                onClick={() => {
                                                    signOut()
                                                    setIsMenuOpen(false)
                                                }}
                                                className="text-[11px] font-bold text-red-500 hover:text-red-400 flex items-center gap-1 mt-0.5"
                                            >
                                                Sign out <ArrowRight className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        href="/login"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center gap-3 p-4 rounded-2xl bg-muted/30 border hover:bg-muted/50 transition-all font-semibold"
                                    >
                                        <div className="p-2 bg-background rounded-xl border shadow-sm">
                                            <User className="h-5 w-5" />
                                        </div>
                                        Sign In
                                    </Link>
                                )}
                            </div>

                            {/* Navigation Links */}
                            <div className="space-y-4">
                                <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground ml-1">Explore</p>
                                <nav className="grid gap-2">
                                    {[
                                        { label: 'Home', href: '/' },
                                        { label: 'Shop', href: '/products' },
                                        { label: 'Dresses', href: '/products?category=dresses' },
                                        { label: 'New Arrivals', href: '/products?category=new' },
                                    ].map((link) => (
                                        <Link
                                            key={link.label}
                                            href={link.href}
                                            onClick={() => setIsMenuOpen(false)}
                                            className="px-4 py-3 rounded-xl hover:bg-muted transition-colors font-medium flex items-center justify-between group"
                                        >
                                            {link.label}
                                            <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    ))}
                                </nav>
                            </div>

                            {/* Search in Mobile Sidebar */}
                            <div className="space-y-4">
                                <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground ml-1">Search</p>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="Find something beautiful..."
                                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted/30 border border-transparent focus:bg-background focus:border-primary/30 transition-all text-sm outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-t text-center">
                            <p className="text-[10px] text-muted-foreground">© 2026 Cloth Online Premium</p>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}
