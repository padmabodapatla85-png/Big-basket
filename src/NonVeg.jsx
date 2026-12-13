
import React from "react";
import "./Nonveg.css";

function Nonveg({ addToCart }) {

  const nonvegItems = [
    {
      id: 101,
      name: "Chicken",
      price: 220,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 102,
      name: "Mutton",
      price: 750,
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },
    {
      id: 103,
      name: "Fish",
      price: 300,
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
      id: 104,
      name: "Prawns",
      price: 400,
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },
    {
      id: 105,
      name: "Chicken Boneless",
      price: 280,
      image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500"
    },
    {
      id: 106,
      name: "Eggs",
      price: 70,
      image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=500"
    }
  ];

  return (
    <div className="nonveg-container">

      <h1>Fresh Non-Veg Products</h1>

      <p className="nonveg-subtitle">
        Fresh and quality non-vegetarian products
      </p>

      <div className="nonveg-grid">

        {nonvegItems.map((item) => (

          <div className="nonveg-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p className="nonveg-price">
              ₹{item.price} / kg
            </p>

            <button
              className="nonveg-btn"
              onClick={() => {
                addToCart(item);
                alert(item.name + " added to cart!");
              }}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Nonveg;
