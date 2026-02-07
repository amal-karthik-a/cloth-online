import Navbar from "@/components/shop/Navbar";
import { createClient } from "@/utils/supabase/server";

export default async function ShopLayout({ children }) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    return (
        <div className="relative flex min-h-screen flex-col">
            <Navbar user={user} />
            <main className="flex-1 bg-background">{children}</main>
            <footer className="border-t py-6 md:py-0">
                <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        © 2026 Cloth Online. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
