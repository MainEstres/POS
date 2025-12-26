import { useState } from "react";
import { useStore } from "@/lib/context/StoreContext";
import { Button } from "../atoms/Button";
import { Input } from "../atoms/Input";
import { Card } from "../atoms/Card";
import { dbMovements, InventoryMovement } from "@/lib/services/db";
import { v4 as uuidv4 } from "uuid";

export const ProductForm = () => {
    const { addProduct } = useStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        sku: "",
        price: "",
        category: "",
        image: ""
    });

    const isInternal = (url: string) => url.startsWith("blob:") || url.startsWith("data:");

    const handleInitialStock = async (productId: string) => {
        // En una implementación real, preguntar al usuario o tener un campo de stock inicial.
        // Aquí lo omito para mantener simple el formulario rápido.
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await addProduct({
                name: formData.name,
                sku: formData.sku,
                price: parseFloat(formData.price),
                image: formData.image,
                category: formData.category
            });
            setFormData({ name: "", sku: "", price: "", category: "", image: "" });
            // TODO: Toast success
        } finally {
            setLoading(false);
        }
    };

    // Función simple de ejemplo para handle image
    // En real PWA, usar file input y convertir a base64
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, image: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    }

    return (
        <Card className="max-w-md w-full mx-auto" variant="glass">
            <h2 className="text-xl font-bold mb-4 text-foreground/80">Nuevo Producto</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input
                    placeholder="Nombre del producto"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                />
                <div className="flex gap-2">
                    <Input
                        placeholder="SKU"
                        value={formData.sku}
                        onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                        required
                    />
                    <Input
                        type="number"
                        step="0.01"
                        placeholder="Precio"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        required
                    />
                </div>

                <Input
                    placeholder="Categoria"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                />

                <div className="flex items-center gap-2">
                    <Input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="flex-1 text-xs file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-primary/20 file:text-primary hover:file:bg-primary/30"
                    />
                </div>



                <Button type="submit" isLoading={loading} className="mt-2 w-full">
                    Crear Producto
                </Button>
            </form>
        </Card>
    );
}
