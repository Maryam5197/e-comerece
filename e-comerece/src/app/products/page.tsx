import { getProducts } from "../../lib/Products";
import ProductCard from "../../components/ProductCard";


export default async function Products() {
const products = await getProducts();


return (
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
{products.map(p => <ProductCard key={p.id} product={p} />)}
</div>
);
}