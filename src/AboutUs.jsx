
import React from "react";
import "./Aboutus.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* Banner */}
      <section className="about-banner">
        <h1>About Us</h1>
        <p>Freshness Delivered To Your Doorstep!</p>
      </section>

      {/* About Section */}
      <section className="about-content">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
            alt="Fresh vegetables and groceries"
          />
        </div>

        <div className="about-text">
          <h2>Welcome to BigBasket</h2>

          <p>
            Welcome to BigBasket, your trusted online grocery
            shopping destination. We make grocery shopping
            simple, convenient and affordable.
          </p>

          <p>
            From fresh vegetables and fruits to quality meat
            and daily essentials, we bring everything you need
            directly to your doorstep.
          </p>

          <h2>Our Mission</h2>

          <p>
            Our mission is to provide fresh, healthy and
            high-quality products at affordable prices.
            We believe in making everyday shopping easy
            and enjoyable.
          </p>
        </div>

      </section>

      {/* Features */}
      <section className="about-features">

        <div className="feature-card">
          <h2>🥬</h2>
          <h3>Fresh Products</h3>
          <p>Fresh vegetables, fruits and groceries every day.</p>
        </div>

        <div className="feature-card">
          <h2>🚚</h2>
          <h3>Fast Delivery</h3>
          <p>Get your favourite groceries delivered to your home.</p>
        </div>

        <div className="feature-card">
          <h2>💚</h2>
          <h3>Best Quality</h3>
          <p>Quality products at affordable prices.</p>
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose Us?</h2>

        <p>
          We focus on freshness, quality, convenience and
          customer satisfaction. Our goal is to make your
          grocery shopping experience better every day.
        </p>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <h2>BigBasket</h2>
        <p>Freshness is our promise!</p>
        <p>© 2026 BigBasket Grocery Store. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default AboutUs;
