// src/components/ProductList.tsx

import React from "react";
import { Product } from "../interfaces/Product";
import ProductCard from "./ProductCard";

interface ProductListProps {
  products: Product[];
  loading: boolean;
  onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  loading,
  onAddToCart,
}) => {
  if (loading) {
    return <p className="status-text">Loading products...</p>;
  }

  if (products.length === 0) {
    return <p className="status-text">No products match your search.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductList;
