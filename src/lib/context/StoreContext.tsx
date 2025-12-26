"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { dbProducts, dbMovements, dbSales, Product, InventoryMovement, Sale } from "../services/db";
import { v4 as uuidv4 } from "uuid";

interface CartItem extends Product {
    quantity: number;
}

interface StoreContextType {
    products: Product[];
    cart: CartItem[];
    sales: Sale[];
    loading: boolean;
    refreshProducts: () => Promise<void>;
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    processSale: () => Promise<boolean>;
    addProduct: (product: Omit<Product, "id">) => Promise<void>;
    deleteProduct: (productId: string) => Promise<void>;
    getStock: (productId: string) => number;
    loadTodaySales: () => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error("useStore must be used within a StoreProvider");
    }
    return context;
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [movements, setMovements] = useState<InventoryMovement[]>([]);
    const [sales, setSales] = useState<Sale[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);

    const refreshMovements = async () => {
        const keys = await dbMovements.keys();
        const items: InventoryMovement[] = [];
        for (const key of keys) {
            const item = await dbMovements.getItem<InventoryMovement>(key);
            if (item) items.push(item);
        }
        setMovements(items);
    };

    const loadTodaySales = async () => {
        const keys = await dbSales.keys();
        const today = new Date().toLocaleDateString();
        const items: Sale[] = [];

        for (const key of keys) {
            const sale = await dbSales.getItem<Sale>(key);
            if (sale) {
                const saleDate = new Date(sale.date).toLocaleDateString();
                if (saleDate === today) {
                    items.push(sale);
                }
            }
        }
        setSales(items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    };

    const refreshProducts = async () => {
        setLoading(true);
        const keys = await dbProducts.keys();
        const items: Product[] = [];
        for (const key of keys) {
            const item = await dbProducts.getItem<Product>(key);
            if (item) items.push(item);
        }
        setProducts(items);
        await refreshMovements();
        await loadTodaySales();
        setLoading(false);
    };

    useEffect(() => {
        refreshProducts();
    }, []);

    const getStock = (productId: string) => {
        return movements
            .filter(m => m.productId === productId)
            .reduce((acc, m) => {
                const qty = Math.abs(m.quantity);
                if (m.type === "COMPRA" || (m.type === "AJUSTE" && m.quantity > 0)) return acc + qty;
                if (m.type === "VENTA" || m.type === "MERMA" || (m.type === "AJUSTE" && m.quantity < 0)) return acc - qty;
                return acc;
            }, 0);
    };

    const addToCart = (product: Product) => {
        setCart((prev) => {
            const existing = prev.find((p) => p.id === product.id);
            const currentStock = getStock(product.id);
            const currentInCart = existing ? existing.quantity : 0;

            if (currentInCart + 1 > currentStock) {
                // En una app real, usaríamos un toast. Alert es temporal.
                alert("Stock insuficiente para este producto.");
                return prev;
            }

            if (existing) {
                return prev.map((p) =>
                    p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: string) => {
        setCart((prev) => prev.filter((p) => p.id !== productId));
    };

    const clearCart = () => setCart([]);

    const processSale = async () => {
        if (cart.length === 0) return false;

        const saleId = uuidv4();
        const date = new Date().toISOString();
        const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

        // Registrar venta
        const sale: Sale = {
            id: saleId,
            date: date,
            total: total,
            items: cart.map(item => ({
                productId: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            }))
        };
        await dbSales.setItem(saleId, sale);

        // Registrar movimientos
        for (const item of cart) {
            const movement: InventoryMovement = {
                id: uuidv4(),
                productId: item.id,
                type: "VENTA",
                quantity: -item.quantity, // Negativo para indicar salida
                date: date,
                reason: `Venta #${saleId.slice(0, 8)}`
            };
            await dbMovements.setItem(movement.id, movement);
        }

        await refreshMovements();
        await loadTodaySales();
        clearCart();
        return true;
    };

    const addProduct = async (productData: Omit<Product, "id">) => {
        const newProduct: Product = { ...productData, id: uuidv4() };
        await dbProducts.setItem(newProduct.id, newProduct);
        await refreshProducts();
    };

    const deleteProduct = async (productId: string) => {
        await dbProducts.removeItem(productId);
        await refreshProducts();
    };

    return (
        <StoreContext.Provider
            value={{
                products,
                cart,
                sales,
                loading,
                refreshProducts,
                addToCart,
                removeFromCart,
                clearCart,
                processSale,
                addProduct,
                deleteProduct,
                getStock,
                loadTodaySales
            }}
        >
            {children}
        </StoreContext.Provider>
    );
};
