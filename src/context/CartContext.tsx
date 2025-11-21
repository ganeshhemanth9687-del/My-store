import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../types';
import { Alert } from 'react-native';

type CartItem = Product & { quantity: number };

interface CartContextType {
    items: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    decrementItem: (productId: string) => void;
    clearCart: () => void;
    total: number;
    storeId: string | null;
    setActiveStore: (id: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [storeId, setStoreId] = useState<string | null>(null);

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const setActiveStore = (id: string) => {
        if (storeId !== id) {
            setStoreId(id);
            setItems([]); // Clear cart when switching stores
        }
    };

    const addToCart = (product: Product) => {
        if (storeId && product.store_id !== storeId) {
            Alert.alert("Error", "Product does not belong to the active store.");
            return;
        }

        setItems(current => {
            const existing = current.find(item => item.id === product.id);
            if (existing) {
                return current.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...current, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: string) => {
        setItems(current => current.filter(item => item.id !== productId));
    };

    const decrementItem = (productId: string) => {
        setItems(current => {
            const existing = current.find(item => item.id === productId);
            if (existing && existing.quantity > 1) {
                return current.map(item =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            }
            return current.filter(item => item.id !== productId);
        });
    };

    const clearCart = () => {
        setItems([]);
    };

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, decrementItem, clearCart, total, storeId, setActiveStore }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
