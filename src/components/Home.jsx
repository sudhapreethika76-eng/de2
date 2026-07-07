import React, { useEffect, useState } from "react";
import "./style.css";
import m1 from "../assets/images/m1.png";
import m2 from "../assets/images/m2.png";
import m3 from "../assets/images/m3.png";
import b1 from "../assets/images/b1.png";
import b2 from "../assets/images/b2.png";
import b3 from "../assets/images/b3.png";
import c1 from "../assets/images/c1.png";
import c2 from "../assets/images/c2.png";
import d1 from "../assets/images/d1.png";
import d3 from "../assets/images/d3.png";
import e2 from "../assets/images/e2.png";
import s3 from "../assets/images/s3.png";

const slides = [
  {
    model: m1,
    title: "SPRING SUMMER ",
    description: "Picture-perfect and fashionably on the dot. The compact Snapshot Small Camera Bag zips open to reveal just enough room for all your essentials.",
    products: [
      { img: d1, name: "RUFFLED ROSETTE TOP", price: "₹41,000" },
      { img: b1, name: "SNAPSHOT CAMERA BAG", price: "₹24,500" },
      { img: c1, name: "CHAIN NECKLACE", price: "₹12,500" },
    ],
  },
  {
    model: m2,
    title: "AUTUMN WINTER ",
    description: "Elevate your everyday style with our latest collection. Discover the perfect blend of modern fashion and timeless accessories.",
    products: [
      { img: b2, name: "LEATHER TOTE BAG", price: "₹45,500" },
      { img: e2, name: "PREMIUM COSMETICS SET", price: "₹9,999" },
      { img: c2, name: "GOLD CHAIN NECKLACE", price: "₹15,000" },
    ],
  },
  {
    model: m3,
    title: "WINTER COLLECTION ",
    description: "Stay ahead of the trend with our premium winter exclusive collection. Hand-picked pieces to perfect your seasonal wardrobe.",
    products: [
      { img: b3, name: "DESIGNER TOTE BAG", price: "₹48,000" },
      { img: d3, name: "EVENING GOWN", price: "₹55,000" },
      { img: s3, name: "CLASSIC HEELS", price: "₹18,500" },
    ],
  },
];

function Home() {
  const [active, setActive] = useState(0);
  const [wishlist, setWishlist] = useState({});
  const [cart, setCart] = useState({});

  const toggleWishlist = (name) => {
    setWishlist(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const toggleCart = (name) => {
    setCart(prev => ({ ...prev, [name]: !prev[name] }));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home-container">
      <main className="main-content">
        <div className="left-section">
          <div className="text-content">
            <h1>{slides[active].title}</h1>
            <p>{slides[active].description}</p>
          </div>
          <div className="models-display">
            <img src={slides[(active + 2) % slides.length].model} className="bg-model model-back-3" alt="" />
            <img src={slides[(active + 1) % slides.length].model} className="bg-model model-back-2" alt="" />
            <img src={slides[(active + 2) % slides.length].model} className="bg-model model-back-1" alt="" />
            <img 
              key={slides[active].model} 
              src={slides[active].model} 
              alt="Model" 
              className="main-model fade-in" 
            />
          </div>
        </div>

        <div className="right-section">
          <div className="products-container fade-in" key={active}>
            {slides[active].products.map((item, index) => (
              <div className="product-card" key={index}>
                <div className="card-top">
                  <span 
                    className={`heart-icon ${wishlist[item.name] ? 'active' : ''}`}
                    onClick={() => toggleWishlist(item.name)}
                  >
                    {wishlist[item.name] ? '♥' : '♡'}
                  </span>
                </div>
                <img src={item.img} alt={item.name} className="product-img" />
                <div className="card-bottom">
                  <div className="product-info">
                    <span className="product-name">{item.name}</span>
                    <span className="product-price">{item.price}</span>
                  </div>
                  <span 
                    className={`add-icon ${cart[item.name] ? 'active' : ''}`}
                    onClick={() => toggleCart(item.name)}
                  >
                    {cart[item.name] ? '✓' : '+'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;