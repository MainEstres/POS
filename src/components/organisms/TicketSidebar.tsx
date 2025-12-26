import { useStore } from "@/lib/context/StoreContext";
import { CartItem } from "../molecules/CartItem";
import { Button } from "../atoms/Button";
import { Card } from "../atoms/Card";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { AnimatePresence } from "framer-motion";

export const TicketSidebar = () => {
    const { cart, removeFromCart, processSale, clearCart } = useStore();

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handleCheckout = async () => {
        if (confirm(`¿Confirmar venta por $${total.toFixed(2)}?`)) {
            await processSale();
            // Toast success here
        }
    };

    return (
        <Card className="flex flex-col h-full bg-white/70 border-l border-white/40 shadow-2xl rounded-l-3xl rounded-r-none" variant="glass">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-primary/10 rounded-full text-primary">
                        <ShoppingBag className="h-5 w-5" />
                    </div>
                    <h2 className="text-xl font-bold">Ticket Actual</h2>
                </div>
                <Button variant="ghost" size="sm" onClick={clearCart} disabled={cart.length === 0} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                    Vaciar
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground opacity-50">
                        <ShoppingBag className="h-12 w-12 mb-2" />
                        <p>El carrito está vacío</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-1">
                        <AnimatePresence>
                            {cart.map((item) => (
                                <CartItem key={item.id} item={item} onRemove={removeFromCart} />
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>

            <div className="mt-6 pt-6 border-t border-neutral/20 space-y-4">
                <div className="space-y-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-2xl font-bold text-foreground">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>

                <Button
                    variant="primary"
                    size="lg"
                    className="w-full text-lg shadow-xl shadow-primary/20 hover:shadow-primary/30"
                    disabled={cart.length === 0}
                    onClick={handleCheckout}
                >
                    <span>Cobrar</span>
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>
        </Card>
    );
};
