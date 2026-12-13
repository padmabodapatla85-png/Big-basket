import React from "react";

function Cart({ cart = [] }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      <h1>🛒 My Shopping Cart</h1>

      {cart.length === 0 ? (
        <h3>Your cart is empty!</h3>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart-item">

            <img
              src={item.image}
              alt={item.name}
              width="100"
            />

            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <p>Quantity: {item.quantity}</p>

            <p>
              Subtotal: ₹{item.price * item.quantity}
            </p>

          </div>
        ))
      )}

      <h2>Total: ₹{total}</h2>

    </div>
  );
}

export default Cart;