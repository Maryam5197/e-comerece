export type Product = {
id: number;
title: string;
price: number;
};


export async function getProducts(): Promise<Product[]> {
return [
{ id: 1, title: "Shirt", price: 1500 },
{ id: 2, title: "Shoes", price: 3500 },
];
}


export async function getProduct(id: number): Promise<Product | undefined> {
const products = await getProducts();
return products.find(p => p.id === id);
}