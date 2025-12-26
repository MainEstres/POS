import { Product } from "@/lib/services/db";
import { Button } from "../atoms/Button";
import { Card } from "../atoms/Card";
import { motion } from "framer-motion";
import { useStore } from "@/lib/context/StoreContext";

import { Trash2 } from "lucide-react";

interface ProductCardProps {
    product: Product;
    onAdd: (product: Product) => void;
    onDelete?: (productId: string) => void;
}

export const ProductCard = ({ product, onAdd, onDelete }: ProductCardProps) => {
    const { getStock } = useStore();
    const stock = getStock(product.id);
    const hasStock = stock > 0;

    console.log(product);
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
        >
            <Card
                className={`flex flex-col h-full gap-3 p-4 border transition-colors group cursor-pointer ${hasStock
                    ? "border-white/20 hover:border-primary/50"
                    : "border-red-200 bg-red-50/10 opacity-70"
                    }`}
                onClick={() => hasStock && onAdd(product)}
            >
                {/* Placeholder de imagen o primera letra */}
                <div className="aspect-video w-full rounded-xl bg-gradient-to-br from-neutral/20 to-neutral/40 flex items-center justify-center text-4xl text-neutral font-bold mb-1 overflow-hidden relative group-hover:shadow-inner transition-all">
                    {product.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    ) : (
                        <span>{product.name.charAt(0).toUpperCase()}</span>
                    )}
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                </div>

                <div className="flex flex-col flex-1">
                    <h3 className="font-semibold text-lg leading-tight text-foreground/90">{product.name}</h3>
                    <span className="text-xs text-muted-foreground mt-1">SKU: {product.sku}</span>
                    <span className="text-xs text-muted-foreground mt-1">Categoria: {product.category}</span>
                    <span className={`text-xs font-bold mt-1 ${hasStock ? "text-primary" : "text-red-500"}`}>
                        {hasStock ? `${stock} unid.` : "Sin Stock"}
                    </span>
                </div>

                <div className="flex items-center justify-between mt-auto pt-2 border-t border-neutral/10">
                    <span className="text-xl font-bold font-mono tracking-tight">${product.price.toFixed(2)}</span>
                    <div className="flex gap-2">
                        {onDelete && (
                            <Button
                                size="sm"
                                variant="ghost"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (confirm("¿Estás seguro de eliminar este producto?")) {
                                        onDelete(product.id);
                                    }
                                }}
                                className="h-8 w-8 p-0 rounded-full bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                            >
                                <Trash2 size={16} />
                            </Button>
                        )}
                        <Button
                            size="sm"
                            variant="ghost"
                            disabled={!hasStock}
                            className="h-8 w-8 p-0 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all disabled:opacity-50"
                        >
                            +
                        </Button>
                    </div>
                </div>
            </Card>
        </motion.div>
    );
};
