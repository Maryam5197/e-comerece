"use client";
import { useCart } from "../../context/CartContext";


export default function CartPage() {
const { cart } = useCart();


return (
<div>
<h1 className="text-x1 font-bold">Cart</h1>
{cart.map((item: any) => (
<p key={item.id}>{item.title} - Rs {item.price}</p>
))}
</div>
);
}