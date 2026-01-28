import Link from "next/link";
import { Product } from "../lib/Products";


export default function ProductCard({ product }: { product: Product }) {
return (
<div className="border p-4">
<h2 className="font-bold">{product.title}</h2>
<p>Rs {product.price}</p>
<Link href={`/products/${product.id}`}>View</Link>
</div>
);
}