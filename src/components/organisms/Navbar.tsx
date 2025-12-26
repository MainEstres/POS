import Link from "next/link";
import { Button } from "../atoms/Button";
import { Store, ShoppingCart } from "lucide-react";

export const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-6 py-3 bg-white/30 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
            <Link href="/" className="flex items-center gap-2 text-foreground hover:opacity-80 transition-opacity">
                <div className="bg-primary rounded-lg p-1 text-white">
                    <Store className="h-6 w-6" />
                </div>
                <span className="font-bold text-xl tracking-tight">Puntos de Venta</span>
            </Link>

            <div className="flex items-center gap-4">
                <Link href="/">
                    <Button variant="ghost" size="sm">Venta</Button>
                </Link>
                <Link href="/products">
                    <Button variant="ghost" size="sm">Productos</Button>
                </Link>
                <Link href="/history">
                    <Button variant="ghost" size="sm">Historial</Button>
                </Link>
            </div>
        </nav>
    );
};
