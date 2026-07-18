// src/pages/Home.tsx

import React, { useEffect, useState } from "react";
import { Product } from "../interfaces/Product";
import { Cart } from "../interfaces/Cart";
import { productService } from "../services/productService";
import { cartService } from "../services/cartService";
import Header from "../components/Header";
import ProductList from "../components/ProductList";
import CartDrawer from "../components/CartDrawer";
import Footer from "../components/Footer";

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [cart, setCart] = useState<Cart>(cartService.createEmptyCart());
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Initial load
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    productService.getAll().then((data) => {
      if (isMounted) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Re-fetch on search (mirrors calling a real search endpoint)
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    productService.search({ searchTerm }).then((data) => {
      if (isMounted) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [searchTerm]);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => cartService.addItem(prev, product));
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    setCart((prev) => cartService.updateQuantity(prev, productId, quantity));
  };

  const handleRemoveItem = (productId: number) => {
    setCart((prev) => cartService.removeItem(prev, productId));
  };

  return (
    <div className="app-shell">
      <Header
        cartCount={cart.totalItems}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="main-content">
        <ProductList
          products={products}
          loading={loading}
          onAddToCart={handleAddToCart}
        />
      </main>

      <CartDrawer
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <Footer />
    </div>
  );
};

export default Home;
