
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "./CartSlice";

import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  // Get cart items from Redux
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // REMOVE ITEM
  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id));

    toast.success(
      `${item.name} removed successfully! 🗑️`
    );
  };

  // INCREASE QUANTITY
  const handleIncrease = (item) => {
    dispatch(increaseQuantity(item.id));

    toast.success(
      `${item.name} quantity increased!`
    );
  };

  // DECREASE QUANTITY
  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(decreaseQuantity(item.id));

      toast.info(
        `${item.name} quantity decreased!`
      );
    } else {
      toast.warning(
        "Minimum quantity is 1. Remove the item instead."
      );
    }
  };

  // CLEAR CART
  const handleClearCart = () => {
    if (cartItems.length === 0) {
      toast.warning("Your cart is already empty!");
      return;
    }

    dispatch(clearCart());

    toast.success(
      "All items removed from cart successfully! 🛒"
    );
  };

  return (
    <div className="cart-page">

      <h1>🛒 My Shopping Cart</h1>

      <p>Review your selected delicious food items.</p>

      {cartItems.length === 0 ? (

        // EMPTY CART
        <div className="empty-cart">
          <h2>🛍️ Your Cart is Empty!</h2>
          <p>Add some delicious food to your cart.</p>
        </div>

      ) : (

        <>

          {/* CLEAR CART BUTTON */}
          <button
            className="remove-btn"
            onClick={handleClearCart}
          >
            Clear Cart
          </button>

          {/* CART ITEMS */}
          <div className="cart-items">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                  />
                )}

                <div className="cart-details">

                  <h3>{item.name}</h3>

                  <p>Price: ₹{item.price}</p>

                  <p>Quantity: {item.quantity}</p>

                  <p>
                    Subtotal: ₹
                    {item.price * item.quantity}
                  </p>

                  {/* QUANTITY BUTTONS */}
                  <div className="quantity-controls">

                    <button
                      onClick={() => handleDecrease(item)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => handleIncrease(item)}
                    >
                      +
                    </button>

                  </div>

                  {/* REMOVE BUTTON */}
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item)}
                  >
                    🗑️ Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* CART SUMMARY */}
          <div className="cart-summary">

            <h2>Cart Summary</h2>

            <h3>
              Total Amount: ₹{totalAmount}
            </h3>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;
