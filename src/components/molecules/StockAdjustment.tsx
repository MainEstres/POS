import { useState } from "react";
import { useStore } from "@/lib/context/StoreContext";
import { Button } from "../atoms/Button";
import { Input } from "../atoms/Input";
import { dbMovements, InventoryMovement } from "@/lib/services/db";
import { v4 as uuidv4 } from "uuid";

interface StockAdjustmentProps {
    productId: string;
    productName: string;
    onClose: () => void;
}

export const StockAdjustment = ({ productId, productName, onClose }: StockAdjustmentProps) => {
    const { refreshProducts } = useStore(); // Actually should refresh movements but context refreshes stock via getStock if triggered
    // Necesitamos exponer refreshMovements o recargar la pagina, por ahora simple reload o hack.
    // Hack: user addProduct logic or similar to trigger updates. Context needs to be better.
    // For now, I will manually create item and then trigger a context refresh via a dummy method or just hope user refreshes page.
    // To do it right: useStore should explose a "addMovement" method.

    // I will add addMovement to store in next step or use direct DB and window location reload for MVP speed

    const [quantity, setQuantity] = useState(0);
    const [type, setType] = useState<"COMPRA" | "MERMA" | "AJUSTE">("COMPRA");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const movement: InventoryMovement = {
                id: uuidv4(),
                productId,
                type,
                quantity: Number(quantity),
                date: new Date().toISOString()
            };
            await dbMovements.setItem(movement.id, movement);
            window.location.reload(); // Hard refresh to update context stock for now
        } finally {
            setLoading(false);
            onClose();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-4 bg-white/50 rounded-xl border border-white/40">
            <h3 className="font-bold text-sm">Ajustar Stock: {productName}</h3>
            <div className="flex gap-2">
                <select
                    className="h-10 rounded-lg bg-white/50 border border-neutral/30 px-2 text-sm"
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                >
                    <option value="COMPRA">Compra (+)</option>
                    <option value="AJUSTE">Ajuste (+/-)</option>
                    <option value="MERMA">Merma (-)</option>
                </select>
                <Input
                    type="number"
                    placeholder="Cant."
                    value={quantity}
                    onChange={e => setQuantity(Number(e.target.value))}
                    className="h-10"
                    required
                />
            </div>
            <Button size="sm" type="submit" isLoading={loading}>Guardar Movimiento</Button>
        </form>
    );
};
