
import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  const popularFoods = [
    {
      id: 1,
      name: "Chicken Biryani",
      category: "Non-Veg",
      price: "₹220",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"
    },
    {
      id: 2,
      name: "Veg Biryani",
      category: "Veg",
      price: "₹160",
      rating: "4.6",
      image:
        "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600"
    },
    {
      id: 3,
      name: "Italian Pizza",
      category: "Veg",
      price: "₹199",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
      id: 4,
      name: "Grilled Chicken",
      category: "Non-Veg",
      price: "₹249",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600"
    }
  ];

  const categories = [
    {
      name: "Vegetarian",
      description: "Fresh and healthy vegetarian dishes",
      image:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
      link: "/veg",
      icon: "🥗",
      className: "veg-category"
    },
    {
      name: "Non-Vegetarian",
      description: "Delicious chicken, fish and more",
      image:
        "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600",
      link: "/nonveg",
      icon: "🍗",
      className: "nonveg-category"
    },
    {
      name: "Desserts",
      description: "Sweet treats to make your day special",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
      link: "/deserts",
      icon: "🍰",
      className: "dessert-category"
    }
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="food-hero">

        <div className="hero-content">

          <div className="hero-label">
            <span>✦</span> FRESH & DELICIOUS EVERY DAY
          </div>

          <h1>
            Delicious Food,
            <br />
            Delivered With
            <span> Love.</span>
          </h1>

          <p>
            Discover delicious meals, explore your favourite dishes
            and enjoy amazing food delivered fresh to your doorstep.
          </p>

          <div className="hero-buttons">
            <Link to="/veg" className="hero-button">
              Explore Menu <span>→</span>
            </Link>

            <Link to="/nonveg" className="hero-secondary-button">
              Discover More
            </Link>
          </div>

          <div className="hero-highlights">
            <div>
              <span>🚚</span>
              <p>Fast Delivery</p>
            </div>

            <div>
              <span>🥗</span>
              <p>Fresh Food</p>
            </div>

            <div>
              <span>❤️</span>
              <p>Best Quality</p>
            </div>
          </div>

        </div>

        <div className="hero-image-wrapper">

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
              alt="Fresh and delicious food"
            />
          </div>

          <div className="floating-offer">
            <div className="offer-icon">🎉</div>
            <div>
              <h3>Special Offers</h3>
              <p>Delicious deals await!</p>
            </div>
          </div>

          <div className="floating-heart">❤️</div>

        </div>

      </section>

      {/* FEATURES STRIP */}
      <section className="features-strip">

        <div className="feature-item">
          <span>🚀</span>
          <div>
            <h4>Quick Delivery</h4>
            <p>Freshness at your door</p>
          </div>
        </div>

        <div className="feature-item">
          <span>🌿</span>
          <div>
            <h4>Fresh Ingredients</h4>
            <p>Quality you can trust</p>
          </div>
        </div>

        <div className="feature-item">
          <span>🍽️</span>
          <div>
            <h4>Tasty Meals</h4>
            <p>Made for food lovers</p>
          </div>
        </div>

        <div className="feature-item">
          <span>💚</span>
          <div>
            <h4>Happy Customers</h4>
            <p>Your happiness matters</p>
          </div>
        </div>

      </section>

      {/* CATEGORY SECTION */}
      <section className="food-categories">

        <div className="section-heading">
          <span>EXPLORE OUR MENU</span>
          <h2>What Are You Craving Today?</h2>
          <p>Choose your favourite category and discover delicious food.</p>
        </div>

        <div className="category-container">

          {categories.map((category) => (
            <Link
              to={category.link}
              className={`category-card ${category.className}`}
              key={category.name}
            >
              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                />

                <span className="category-icon">
                  {category.icon}
                </span>
              </div>

              <div className="category-info">
                <h3>{category.name}</h3>

                <p>{category.description}</p>

                <span className="category-link">
                  Explore Now <span>→</span>
                </span>
              </div>

            </Link>
          ))}

        </div>

      </section>

      {/* POPULAR FOOD SECTION */}
      <section className="popular-food">

        <div className="section-heading">
          <span>OUR SPECIALITIES</span>
          <h2>Popular Dishes ❤️</h2>
          <p>Explore the dishes loved by food lovers.</p>
        </div>

        <div className="food-grid">

          {popularFoods.map((food) => (
            <div className="home-food-card" key={food.id}>

              <div className="food-image">
                <img
                  src={food.image}
                  alt={food.name}
                />

                <span className="food-rating">
                  ⭐ {food.rating}
                </span>

                <span className="food-image-tag">
                  Popular
                </span>
              </div>

              <div className="food-details">

                <span className="food-category">
                  {food.category}
                </span>

                <h3>{food.name}</h3>

                <div className="food-bottom">

                  <div className="food-price">
                    <span>Starting from</span>
                    <h4>{food.price}</h4>
                  </div>

                  <Link
                    to={food.category === "Veg" ? "/veg" : "/nonveg"}
                    className="view-food-button"
                  >
                    View Menu →
                  </Link>

                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* SPECIAL OFFER SECTION */}
      <section className="food-offer">

        <div className="offer-content">

          <span className="offer-label">
            ✨ MADE WITH LOVE
          </span>

          <h2>
            Good Food Makes
            <br />
            Every Moment Special!
          </h2>

          <p>
            From delicious meals to sweet treats,
            find everything you love in one place.
          </p>

          <Link to="/nonveg" className="offer-button">
            Order Your Favourite <span>→</span>
          </Link>

        </div>

        <div className="offer-visual">
          <div className="offer-circle">
            🍕
          </div>
          <span className="offer-decoration">✨</span>
          <span className="offer-decoration second">❤️</span>
        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="why-choose">

        <div className="section-heading">
          <span>WHY CHOOSE US?</span>
          <h2>We Care About Your Happiness</h2>
          <p>Every meal is an opportunity to make you smile.</p>
        </div>

        <div className="benefits-grid">

          <div className="benefit-card">
            <div>🚚</div>
            <h3>Fast Delivery</h3>
            <p>Enjoy convenient doorstep delivery.</p>
          </div>

          <div className="benefit-card">
            <div>🥬</div>
            <h3>Fresh Food</h3>
            <p>Fresh ingredients and delicious meals.</p>
          </div>

          <div className="benefit-card">
            <div>🛡️</div>
            <h3>Quality Service</h3>
            <p>We focus on quality and customer satisfaction.</p>
          </div>

          <div className="benefit-card">
            <div>❤️</div>
            <h3>Made With Love</h3>
            <p>Bringing happiness through every meal.</p>
          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">

        <div className="footer-main">

          <div className="footer-brand">
            <h2>🍽️ Foodie<span>Change</span></h2>
            <p>Fresh Food, Happy Life ❤️</p>
            <p>
              Discover delicious food and make every
              meal a special experience.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/home">Home</Link>
            <Link to="/veg">Veg</Link>
            <Link to="/nonveg">Non-Veg</Link>
            <Link to="/deserts">Desserts</Link>
          </div>

          <div className="footer-links">
            <h3>Customer Section</h3>
            <Link to="/cart">My Cart</Link>
            <Link to="/orders">My Orders</Link>
          </div>

          <div className="footer-contact">
            <h3>Stay Connected</h3>
            <p>Fresh Food, Happy Life!</p>
            <div className="social-icons">
              <span>📸</span>
              <span>📘</span>
              <span>💬</span>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 FoodieChange. All Rights Reserved.</p>
          <p>Made with ❤️ for Food Lovers</p>
        </div>

      </footer>

    </div>
  );
}

export default Home;
