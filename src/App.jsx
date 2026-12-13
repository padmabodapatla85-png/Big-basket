
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Cart from "./Cart";
import AboutUs from "./AboutUs";

import "./Home.css";

function App() {

  const [cart, setCart] = useState([]);

  // Add products to cart
  const addToCart = (product) => {

    setCart((prevCart) => {

      const existing = prevCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prevCart,
        { ...product, quantity: 1 }
      ];
    });
  };

  // Calculate total cart quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>

      <div className="home">

        {/* Common Navbar */}

        <nav className="navbar">

          <Link to="/" className="logo">
            big<span>basket</span>
          </Link>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/veg">Vegetables</Link>
            </li>

            <li>
              <Link to="/nonveg">Non-Veg</Link>
            </li>

            <li>
              <Link to="/about">About Us</Link>
            </li>
          </ul>

          <Link to="/cart" className="cart-btn">
            🛒 My Cart ({cartCount})
          </Link>

        </nav>

        {/* Website Pages */}

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/veg"
            element={<Veg addToCart={addToCart} />}
          />

          <Route
            path="/nonveg"
            element={<Nonveg addToCart={addToCart} />}
          />

          <Route
            path="/cart"
            element={<Cart cart={cart} />}
          />

          <Route
            path="/about"
            element={<AboutUs />}
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;
