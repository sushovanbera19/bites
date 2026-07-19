import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import "../../public/styles/ProductPage.css";
import AOS from "aos";
import "aos/dist/aos.css";

import { getMenuItemById, menuData } from "../data/menuData";
import { reviewsData } from "../data/reviewsData";
import { useCart } from "../context/CartContext";
import Card from "./layout/productcard";

const tabs = [
  { id: "details", label: "Details" },
  { id: "nutrition", label: "Nutrition" },
  { id: "reviews", label: "Customer Reviews" },
];

const StarRating = ({ count }) => (
  <span style={{ color: "#FFD700" }}>
    {"★".repeat(count)}
    {"☆".repeat(5 - count)}
  </span>
);

const TabContent = ({ activeTab, dish }) => {
  if (activeTab === "details")
    return <p data-aos="fade-up">{dish.description}</p>;
  if (activeTab === "nutrition")
    return (
      <p data-aos="fade-up">
        Approx. <strong>{dish.calories || 450} kcal</strong> per serving. Exact
        nutrition values may vary based on preparation.
      </p>
    );
  if (activeTab === "reviews")
    return reviewsData
      .filter((r) => r.status === "approved")
      .slice(0, 3)
      .map((r, i) => (
        <div key={r.id} className="review-box" data-aos="zoom-in-up" data-aos-delay={i * 150}>
          <strong>{r.name}</strong> – <StarRating count={r.rating} />
          <p>{r.comment}</p>
          <small>{r.date}</small>
        </div>
      ));
  return null;
};

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const dish = useMemo(() => getMenuItemById(id), [id]);
  const [activeTab, setActiveTab] = useState("details");
  const [serves, setServes] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  useEffect(() => {
    if (!dish) {
      navigate("/menu");
      return;
    }
    setActiveTab("details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, dish, navigate]);

  if (!dish) return null;

  const related = menuData
    .filter((item) => item.category === dish.category && item.id !== dish.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(dish, serves === "5+" ? 5 : serves);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="product-page" data-aos="fade-up">
      <div className="product-header" data-aos="fade-right" data-aos-duration="800">
        <div className="image-section" data-aos="zoom-in" data-aos-duration="800">
          <img src={dish.image} alt={dish.title} className="main-product-image" />
        </div>

        <div className="details-section" data-aos="zoom-in-up" data-aos-delay="200" data-aos-duration="800">
          <h2 className="title" data-aos="fade-up" data-aos-delay="300">
            {dish.title}
          </h2>
          <p className="subtitle" data-aos="fade-up" data-aos-delay="350">
            {dish.category}
          </p>

          <div className="rating" data-aos="fade-up" data-aos-delay="400">
            <StarRating count={dish.rating} /> ({dish.rating * 8})
          </div>

          <p className="desc" data-aos="fade-up" data-aos-delay="450">
            {dish.description}
          </p>

          <div className="tags" data-aos="fade-up" data-aos-delay="500">
            {(dish.tags || []).map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <div className="flex-row" data-aos="fade-up" data-aos-delay="550">
            <div className="price-label">Price</div>
            <div className="price">${dish.price.toFixed(2)}</div>
          </div>

          <div className="flex-row" data-aos="fade-up" data-aos-delay="600">
            <div className="price-label">Serves</div>
            <div className="serves-box">
              {[1, 2, 3, 4, "5+"].map((s) => (
                <button
                  key={s}
                  className={`serve-btn ${serves === s ? "active" : ""}`}
                  onClick={() => setServes(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div data-aos="zoom-in" data-aos-delay="400">
            <button
              className="add-to-cart-full-btn"
              onClick={handleAddToCart}
            >
              {added ? "Added ✓" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      <div className="tab-container" data-aos="fade-up" data-aos-delay="200">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
            data-aos="fade-up"
            data-aos-delay={tabs.indexOf(tab) * 100}
          >
            {tab.label}
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <TabContent activeTab={activeTab} dish={dish} />
      </div>

      {related.length > 0 && (
        <div className="related-dishes" data-aos="fade-up">
          <h3>You Might Also Like</h3>
          <div className="popular-wrapper">
            {related.map((item) => (
              <Card
                key={item.id}
                id={item.id}
                title={item.title}
                image={item.image}
                rating={item.rating}
                price={item.price}
                description={item.description}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;
