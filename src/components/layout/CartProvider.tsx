"use client";

/**
 * Provides: Client-side cart state (items, addToCart, removeFromCart, updateQuantity, clearCart)
 * across the Header, PlantCard, and PlantDetail without a backend.
 */

import { createContext, ReactNode, useContext, useState } from "react";
import { Plant } from "@/types/plant";

export interface CartItem {
  plant: Plant;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  addToCart: (plant: Plant) => void;
  updateQuantity: (plantId: string, quantity: number) => void;
  removeFromCart: (plantId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  function addToCart(plant: Plant) {
    setItems((prev) => {
      const existing = prev.find((item) => item.plant.id === plant.id);
      if (existing) {
        return prev.map((item) =>
          item.plant.id === plant.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { plant, quantity: 1 }];
    });
  }

  function updateQuantity(plantId: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(plantId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.plant.id === plantId ? { ...item, quantity } : item
      )
    );
  }

  function removeFromCart(plantId: string) {
    setItems((prev) => prev.filter((item) => item.plant.id !== plantId));
  }

  function clearCart() {
    setItems([]);
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
