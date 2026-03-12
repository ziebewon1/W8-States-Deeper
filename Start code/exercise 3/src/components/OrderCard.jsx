import React from "react";

export default function OrderCard({ order, onIncreaseQuantity, onDecreaseQuantity }) {
  const { product, price, quantity } = order;

  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>$ {price}</small>
      </div>

      <div className="order-quantity">
        <div
          className={`order-button${quantity <= 0 ? ' disable' : ''}`}
          onClick={() => quantity > 0 && onDecreaseQuantity()}
        >
          -
        </div>
        <h4>{quantity}</h4>
        <div
          className="order-button"
          onClick={() => onIncreaseQuantity()}
        >
          +
        </div>
      </div>
    </div>
  );
}

