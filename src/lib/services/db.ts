import localforage from "localforage";

// Configuración de LocalForage
localforage.config({
    name: "vibe-pos",
    version: 1.0,
    storeName: "vibe_pos_db", // Should be alphanumeric, with underscores.
    description: "Base de datos local para Vibe POS PWA",
});

export const dbProducts = localforage.createInstance({
    name: "vibe-pos",
    storeName: "products",
});

export const dbMovements = localforage.createInstance({
    name: "vibe-pos",
    storeName: "movements",
});

export const dbSales = localforage.createInstance({
    name: "vibe-pos",
    storeName: "sales",
});

// Tipos
export type Product = {
    id: string;
    name: string;
    price: number;
    sku: string;
    image?: string;
    category?: string;
};

export type SaleItem = {
    productId: string;
    name: string;
    price: number;
    quantity: number;
};

export type Sale = {
    id: string;
    date: string;
    total: number;
    items: SaleItem[];
};

export type MovementType = "COMPRA" | "VENTA" | "MERMA" | "AJUSTE";

export type InventoryMovement = {
    id: string;
    productId: string;
    type: MovementType;
    quantity: number; // Positivo o negativo manejado en la lógica
    date: string;
    reason?: string;
};

// Helpers iniciales para seed (opcional) o verificación
export const initDB = async () => {
    try {
        await dbProducts.ready();
        await dbMovements.ready();
        await dbSales.ready();
        console.log("LocalForage ready");
    } catch (e) {
        console.error("LocalForage error", e);
    }
}
