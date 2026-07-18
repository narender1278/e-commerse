// src/components/Header.tsx

import React from "react";

interface HeaderProps {
  cartCount: number;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({
  cartCount,
  searchTerm,
  onSearchChange,
  onCartClick,
}) => {
  return (
    <header className="site-header">
      <div className="brand">ShopSphere</div>

      <input
        className="search-input"
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <button className="cart-button" onClick={onCartClick}>
        Cart
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </button>
    </header>
  );
};

export default Header;
