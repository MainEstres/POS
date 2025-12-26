"use client";

import { useState } from "react";
import { ProductForm } from "@/components/organisms/ProductForm";
import { useStore } from "@/lib/context/StoreContext";
import { Card } from "@/components/atoms/Card";
import { Button } from "@/components/atoms/Button";
import { StockAdjustment } from "@/components/molecules/StockAdjustment";
import { Plus, Package } from "lucide-react";

export default function ProductsPage() {
    const { products, getStock } = useStore();
    const [adjustingId, setAdjustingId] = useState<string | null>(null);

    return (
        <div className="container mx-auto p-6 max-w-5xl space-y-8 pb-20">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-foreground">Gestión de Inventario</h1>
                <p className="text-muted-foreground">Alta de productos y entrada de mercadería.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <div className="sticky top-24">
                        <ProductForm />
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Package className="h-5 w-5 text-primary" />
                        Existencias
                    </h2>

                    <div className="grid gap-3">
                        {products.length === 0 && (
                            <div className="p-8 text-center text-muted-foreground glass rounded-xl">
                                No hay productos. Crea uno a la izquierda.
                            </div>
                        )}

                        {products.slice().reverse().map(p => {
                            const stock = getStock(p.id);
                            return (
                                <Card key={p.id} className="flex flex-col sm:flex-row gap-4 p-4 items-start sm:items-center justify-between" variant="glass">
                                    <div className="flex gap-4 items-center flex-1">
                                        {p.image ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img src={p.image} className="w-12 h-12 rounded-lg object-cover bg-white" alt="" />
                                        ) : (
                                            <div className="w-12 h-12 rounded-lg bg-neutral/20 flex items-center justify-center font-bold text-neutral">
                                                {p.name.charAt(0)}
                                            </div>
                                        )}
                                        <div>
                                            <p className="font-bold text-foreground">{p.name}</p>
                                            <div className="flex gap-3 text-xs text-muted-foreground">
                                                <span>SKU: {p.sku}</span>
                                                <span className="font-mono text-primary font-bold">${p.price.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                                        <div className="text-right">
                                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Stock</p>
                                            <p className={`text-2xl font-bold ${stock > 0 ? 'text-foreground' : 'text-red-500'}`}>
                                                {stock}
                                            </p>
                                        </div>

                                        {adjustingId === p.id ? (
                                            <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-10 flex items-center justify-center p-4 rounded-xl">
                                                <div className="w-full max-w-sm">
                                                    <StockAdjustment
                                                        productId={p.id}
                                                        productName={p.name}
                                                        onClose={() => setAdjustingId(null)}
                                                    />
                                                    <Button variant="ghost" size="sm" onClick={() => setAdjustingId(null)} className="mt-2 w-full">Cancelar</Button>
                                                </div>
                                            </div>
                                        ) : (
                                            <Button size="sm" variant="glass" onClick={() => setAdjustingId(p.id)}>
                                                <Plus className="h-4 w-4 mr-1" /> Ajustar
                                            </Button>
                                        )}
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
