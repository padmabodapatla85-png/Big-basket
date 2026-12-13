
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

  return (
    <div className="home">

      {/* Hero Section */}

      <section className="hero">

        <div className="hero-content">

          <h1>
            Freshness Delivered<br />
            To Your Doorstep!
          </h1>

          <p>
            Shop fresh vegetables, fruits, meat and groceries
            at the best prices.
          </p>

          <Link to="/veg" className="shop-btn">
            Shop Now
          </Link>

        </div>

      </section>

      {/* Categories Section */}

      <section className="categories">

        <h2>Shop By Category</h2>

        <div className="category-container">

          <Link to="/veg" className="category-card">

            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400"
              alt="Vegetables"
            />

            <h3>Fresh Vegetables</h3>

          </Link>

          <Link to="/nonveg" className="category-card">

            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400"
              alt="Meat"
            />

            <h3>Fresh Meat</h3>

          </Link>

          <Link to="/veg" className="category-card">

            <img
              src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400"
              alt="Fruits"
            />

            <h3>Fresh Fruits</h3>

          </Link>

        </div>

      </section>

      {/* Offers Section */}

      <section className="offer">

        <h2>Get 20% OFF on Your First Order!</h2>

        <p>
          Fresh groceries, great prices, happy shopping.
        </p>

        <Link to="/veg">
          Explore Products
        </Link>

      </section>

      {/* Footer */}

      <footer>

        <p>
          © 2026 BigBasket Inspired Grocery Store.
          All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default Home;
