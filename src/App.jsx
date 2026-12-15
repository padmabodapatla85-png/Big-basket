
import "./App.css";

import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import Nonveg from "./NonVeg.jsx";
import Deserts from "./Deserts.jsx";
import Cart from "./Cart.jsx";
import Orders from "./Orders.jsx";

import { useSelector } from "react-redux";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const cartItems = useSelector(
    (globalState) => globalState.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <div className="app-container">

        <nav className="navbar">

          <div className="logo">
            <span className="logo-icon">🍽️</span>
            <h2>
              Foodie<span>Change</span>
            </h2>
          </div>

          <div className="nav-links">

            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/veg"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Veg
            </NavLink>

            <NavLink
              to="/nonveg"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Non-Veg
            </NavLink>

            <NavLink
              to="/deserts"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Deserts
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              🛒 Cart ({cartCount})
            </NavLink>

            <NavLink
              to="/orders"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              📦 Orders
            </NavLink>

          </div>

          <div className="nav-tagline">
            Fresh Food, Happy Life ❤️
          </div>

        </nav>

        <main>
          <Routes>

            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<Nonveg />} />
            <Route path="/deserts" element={<Deserts />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />

            <Route
              path="*"
              element={<Navigate to="/home" replace />}
            />

          </Routes>
        </main>

      </div>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
        newestOnTop
      />

    </BrowserRouter>
  );
}

export default App;
