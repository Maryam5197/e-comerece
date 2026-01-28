"use client";
import { createContext, useContext, useState } from "react";


type CartItem = { id: number; title: string; price: number };


const CartContext = createContext<any>(null);


export function CartProvider({ children }: { children: React.ReactNode }) {
const [cart, setCart] = useState<CartItem[]>([]);


const addToCart = (item: CartItem) => setCart([...cart, item]);


return (
<CartContext.Provider value={{ cart, addToCart }}>
{children}
</CartContext.Provider>
);
}


export const useCart = () => useContext(CartContext);