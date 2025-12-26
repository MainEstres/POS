import { Product } from "@/lib/services/db";
import { Button } from "../atoms/Button";
import { Trash2 } from "lucide-react";
import { motion } from "framer-motion";

interface CartItemProps {
    item: Product & { quantity: number };
    onRemove: (id: string) => void;
}

export const CartItem = ({ item, onRemove }: CartItemProps) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="flex items-center justify-between p-3 mb-2 rounded-xl bg-white/40 border border-white/20 shadow-sm"
        >
            <div className="flex flex-col">
                <span className="font-medium text-sm text-foreground/90">{item.name}</span>
                <span className="text-xs text-muted-foreground">x{item.quantity} · ${item.price.toFixed(2)} u.</span>
            </div>

            <div className="flex items-center gap-3">
                <span className="font-bold text-md font-mono">${(item.quantity * item.price).toFixed(2)}</span>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-neutral hover:text-red-500 hover:bg-red-500/10"
                    onClick={() => onRemove(item.id)}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </motion.div>
    );
};
