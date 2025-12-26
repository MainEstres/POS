import { useState } from "react";
import { useStore } from "@/lib/context/StoreContext";
import { ProductCard } from "../molecules/ProductCard";
import { SearchBar } from "../molecules/SearchBar";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const ProductGrid = () => {
    const { products, loading, addToCart, deleteProduct } = useStore();
    const [searchTerm, setSearchTerm] = useState("");

    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full w-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full gap-6">
            <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold text-foreground">Catálogo</h2>
                <SearchBar
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar por nombre, SKU o categoria..."
                />
            </div>

            {filteredProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground glass rounded-2xl">
                    <p>No se encontraron productos.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 overflow-y-auto pb-20 pr-2 custom-scrollbar">
                    <AnimatePresence>
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAdd={addToCart}
                                onDelete={deleteProduct}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};
