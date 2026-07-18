// src/components/CartDrawer.tsx

import React from "react";
import { Cart } from "../interfaces/Cart";

interface CartDrawerProps {
  cart: Cart;
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({
  cart,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  if (!isOpen) return null;

  return (
    <div className="cart-drawer-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer-header">
          <h2>Your Cart</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        {cart.items.length === 0 ? (
          <p className="status-text">Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-items">
              {cart.items.map((item) => (
                <li key={item.product.id} className="cart-item">
                  <img src={item.product.imageUrl} alt={item.product.name} />
                  <div className="cart-item-details">
                    <span>{item.product.name}</span>
                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.product.id, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.product.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <span>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                  <button
                    className="remove-button"
                    onClick={() => onRemoveItem(item.product.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart-summary">
              <span>Total ({cart.totalItems} items)</span>
              <span>${cart.totalPrice.toFixed(2)}</span>
            </div>
            <button className="checkout-button">Checkout</button>
          </>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
