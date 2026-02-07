import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-background">
                <div className="absolute inset-0 z-0">
                    {/* Using a high-quality women's fashion banner. Darkened for text readability */}
                    <img
                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
                        alt="Fashion Banner"
                        className="w-full h-full object-cover opacity-60 dark:opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 text-center space-y-8 max-w-4xl px-4 animate-in fade-in zoom-in duration-1000">
                    <Badge>New Season</Badge>
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-foreground drop-shadow-sm">
                        Ferah Fashion
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light">
                        Elegance defined. Discover the latest collection of premium women's wear, designed for the modern muse.
                    </p>
                    <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/products" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground h-14 px-8 rounded-full text-lg font-medium hover:bg-primary/90 transition-transform hover:scale-105 shadow-lg shadow-primary/25">
                            Shop Collection <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link href="/products?category=sale" className="inline-flex items-center justify-center gap-2 bg-background border border-input h-14 px-8 rounded-full text-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                            View Lookbook
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Collections */}
            <section className="py-24 bg-background">
                <div className="container px-4 mx-auto">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Curated Collections</h2>
                            <p className="text-muted-foreground mt-2">Hand-picked styles just for you.</p>
                        </div>
                        <Link href="/products" className="hidden md:inline-flex items-center gap-2 text-primary hover:underline underline-offset-4">
                            View all collections <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Elegant Dresses', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1966&auto=format&fit=crop', link: '/products?category=dresses' },
                            { title: 'Modern Hijabs', img: 'https://images.unsplash.com/photo-1582234035626-d668c2aaa751?q=80&w=1760&auto=format&fit=crop', link: '/products?category=hijabs' },
                            { title: 'Chic Accessories', img: 'https://images.unsplash.com/photo-1616423668352-73a4b655f464?q=80&w=1778&auto=format&fit=crop', link: '/products?category=accessories' }
                        ].map((col, i) => (
                            <Link key={i} href={col.link} className="group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer block border bg-muted">
                                <img
                                    src={col.img}
                                    alt={col.title}
                                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                    <h3 className="text-2xl font-bold mb-2">{col.title}</h3>
                                    <div className="flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                                        Explore Now <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-8 text-center md:hidden">
                        <Link href="/products" className="inline-flex items-center gap-2 text-primary hover:underline underline-offset-4">
                            View all collections <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* New Arrivals Preview Grid could go here */}

            {/* Values */}
            <section className="py-24 border-t bg-muted/30">
                <div className="container px-4 mx-auto grid md:grid-cols-3 gap-12 text-center">
                    <div className="space-y-4 p-6 rounded-2xl hover:bg-background transition-colors duration-300">
                        <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="text-2xl">✨</span>
                        </div>
                        <h3 className="text-xl font-bold">Premium Fabric</h3>
                        <p className="text-muted-foreground leading-relaxed">Sourced from the finest mills to ensure softness, durability, and a luxurious feel.</p>
                    </div>
                    <div className="space-y-4 p-6 rounded-2xl hover:bg-background transition-colors duration-300">
                        <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="text-2xl">🚚</span>
                        </div>
                        <h3 className="text-xl font-bold">Fast Delivery</h3>
                        <p className="text-muted-foreground leading-relaxed">Experience swift shipping on all orders, bringing fashion to your doorstep in days.</p>
                    </div>
                    <div className="space-y-4 p-6 rounded-2xl hover:bg-background transition-colors duration-300">
                        <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="text-2xl">💬</span>
                        </div>
                        <h3 className="text-xl font-bold">24/7 Support</h3>
                        <p className="text-muted-foreground leading-relaxed">Our dedicated style team is here to assist you anytime with your fashion needs.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}

function Badge({ children }) {
    return (
        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
            {children}
        </span>
    )
}
