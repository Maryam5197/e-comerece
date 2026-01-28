import Link from "next/link";


export default function Header() {
return (
<header className="bg-black text-white p-4">
<nav className="flex justify-between">
<Link href="/">Shop</Link>
<div className="space-x-4">
<Link href="/products">Products</Link>
<Link href="/cart">Cart</Link>
</div>
</nav>
</header>
);
}