
import React from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addToCart } from "./CartSlice";
import "./NonVeg.css";

function Nonveg() {
  const dispatch = useDispatch();

  const foods = [
    {
      name: "Chicken Curry",
      price: 220,
      rating: "4.8 ⭐",
      description: "Delicious spicy chicken curry.",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },
    {
      name: "Chicken Biryani",
      price: 250,
      rating: "4.9 ⭐",
      description: "Traditional aromatic chicken biryani.",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600"
    },
    {
      name: "Grilled Chicken",
      price: 280,
      rating: "4.7 ⭐",
      description: "Juicy and delicious grilled chicken.",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600"
    },
    {
      name: "Chicken 65",
      price: 180,
      rating: "4.6 ⭐",
      description: "Crispy and spicy chicken starter.",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },
    {
      name: "Fish Fry",
      price: 200,
      rating: "4.7 ⭐",
      description: "Crispy fried fish with spices.",
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600"
    },
    {
      name: "Mutton Biryani",
      price: 320,
      rating: "4.9 ⭐",
      description: "Flavorful biryani with tender mutton.",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600"
    },
    {
      name: "Chicken Tikka",
      price: 240,
      rating: "4.8 ⭐",
      description: "Smoky and spicy chicken tikka.",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600"
    },
    {
      name: "Prawn Fry",
      price: 290,
      rating: "4.7 ⭐",
      description: "Delicious prawns cooked with spices.",
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600"
    },
    {
      name: "Egg Curry",
      price: 150,
      rating: "4.5 ⭐",
      description: "Homemade spicy egg curry.",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },
    {
      name: "Butter Chicken",
      price: 270,
      rating: "4.8 ⭐",
      description: "Creamy tomato-based chicken curry.",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },
    {
      name: "Chicken Shawarma",
      price: 160,
      rating: "4.7 ⭐",
      description: "Delicious chicken wrapped in soft bread.",
      image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600"
    },
    {
      name: "Chicken Nuggets",
      price: 190,
      rating: "4.6 ⭐",
      description: "Golden and crispy chicken nuggets.",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600"
    },
    {
      name: "Tandoori Chicken",
      price: 300,
      rating: "4.9 ⭐",
      description: "Traditional tandoori chicken with spices.",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600"
    },
    {
      name: "Fish Curry",
      price: 230,
      rating: "4.7 ⭐",
      description: "Fresh fish cooked in spicy curry.",
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600"
    },
    {
      name: "Chilli Chicken",
      price: 210,
      rating: "4.8 ⭐",
      description: "Indo-Chinese chicken tossed with sauces.",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },
    {
      name: "Mutton Curry",
      price: 310,
      rating: "4.8 ⭐",
      description: "Rich and flavorful traditional mutton curry.",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600"
    },
    {
      name: "Chicken Fried Rice",
      price: 200,
      rating: "4.6 ⭐",
      description: "Fried rice with chicken and vegetables.",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600"
    },
    {
      name: "Prawn Biryani",
      price: 290,
      rating: "4.8 ⭐",
      description: "Aromatic rice cooked with delicious prawns.",
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600"
    }
  ];

  const handleAddToCart = (food) => {
    dispatch(
      addToCart({
        ...food,
        id: "nonveg-" + food.name,
      })
    );

    toast.success(`${food.name} successfully added to cart! 🛒`);
  };

  return (
    <div className="nonveg-page">

      <section className="nonveg-hero">
        <span className="nonveg-label">DELICIOUS NON-VEG FOOD</span>
        <h1>Enjoy Our Delicious Non-Veg Dishes</h1>
        <p>
          Discover delicious chicken, fish, mutton and prawn dishes
          prepared with fresh ingredients and amazing flavours.
        </p>
        <a href="#nonveg-products" className="nonveg-shop-btn">
          Explore Menu
        </a>
      </section>

      <section className="nonveg-products" id="nonveg-products">

        <div className="nonveg-heading">
          <span>OUR NON-VEGETARIAN MENU</span>
          <h2>Explore Our Delicious Dishes</h2>
          <p>Discover your favourite non-vegetarian meals.</p>
        </div>

        <div className="nonveg-grid">

          {foods.map((food, index) => (
            <div className="nonveg-card" key={food.name}>

              <div className="nonveg-image">
                <img src={food.image} alt={food.name} />
                <span className="nonveg-rating">
                  {food.rating}
                </span>
              </div>

              <div className="nonveg-details">
                <h3>{food.name}</h3>
                <p>{food.description}</p>

                <div className="nonveg-bottom">
                  <h4>₹{food.price}</h4>

                  <button
                    className="add-cart-btn"
                    onClick={() => handleAddToCart(food)}
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>

            </div>
          ))}

        </div>
      </section>

      <footer className="nonveg-footer">
        <h2>🍽️ FoodieHub</h2>
        <p>Fresh Food, Happy Life ❤️</p>
        <p>© 2026 FoodieHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Nonveg;
