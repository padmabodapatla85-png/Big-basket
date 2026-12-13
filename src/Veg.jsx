
import React from "react";
import "./Veg.css";

function Veg({ addToCart }) {

  const vegetables = [
    {
      name: "Tomatoes",
      price: 40,
      priceLabel: "₹40 / kg",
      image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400"
    },
    {
      name: "Potatoes",
      price: 30,
      priceLabel: "₹30 / kg",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"
    },
    {
      name: "Carrots",
      price: 50,
      priceLabel: "₹50 / kg",
      image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400"
    },
    {
      name: "Onions",
      price: 35,
      priceLabel: "₹35 / kg",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400"
    },
    {
      name: "Broccoli",
      price: 60,
      priceLabel: "₹60 / kg",
      image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400"
    },
    {
      name: "Capsicum",
      price: 45,
      priceLabel: "₹45 / kg",
      image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400"
    },
    {
      name: "Apples",
      price: 120,
      priceLabel: "₹120 / kg",
      image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400"
    },
    {
      name: "Bananas",
      price: 50,
      priceLabel: "₹50 / dozen",
      image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400"
    }
  ];

  return (
    <div className="veg-page">

      <div className="veg-banner">
        <h1>Fresh Vegetables & Fruits</h1>
        <p>Healthy Food, Healthy Life!</p>
      </div>

      <h2 className="veg-title">Our Fresh Products</h2>

      <div className="veg-container">

        {vegetables.map((item, index) => (
          <div className="veg-card" key={index}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>{item.priceLabel}</p>

            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Veg;
