import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { CartProvider } from "../context/CartContext";


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="min-h-screen flex flex-col">
<CartProvider>
<Header />
<main className="grow container mx-auto p-4">{children}</main>
<Footer />
</CartProvider>
</body>
</html>
);
}