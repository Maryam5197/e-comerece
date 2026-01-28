import { getProduct } from "../../../lib/Products";


export default async function ProductDetail({ params }: { params: { id: string } }) {
const product = await getProduct(Number(params.id));
if (!product) return <p>Product not found</p>;


return (
<div>
<h1 className="text-xl font-bold">{product.title}</h1>
<p>Price: Rs {product.price}</p>
</div>
);
}