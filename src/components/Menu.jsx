import { useEffect, useMemo, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../../public/styles/ProductMenu.css";

import Card from "./layout/productcard";
import { menuData, categories } from "../data/menuData";

const ProductMenu = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    AOS.init({ duration: 900, easing: "ease-in-out", once: true });
  }, []);

  const filteredDishes = useMemo(() => {
    return menuData.filter((dish) => {
      const matchesCategory =
        activeCategory === "All" || dish.category === activeCategory;
      const matchesSearch = dish.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="main-menu-page">
      <h3 data-aos="fade-up" data-aos-duration="800" className="main-title">
        Our <span>Menu</span>
      </h3>

      <p
        className="menu-heading-description"
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="900"
      >
        Freshly prepared dishes made with quality ingredients — pick a
        category below or search for something specific.
      </p>

      <div className="menu-toolbar" data-aos="fade-up" data-aos-delay="250">
        <div className="menu-categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-chip ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="menu-search-input"
          placeholder="Search dishes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredDishes.length === 0 ? (
        <p className="menu-empty-state">No dishes match your search.</p>
      ) : (
        <div className="popular-wrapper">
          {filteredDishes.map((dish, index) => (
            <div key={dish.id} data-aos="flip-up" data-aos-delay={(index % 4) * 150}>
              <Card
                id={dish.id}
                title={dish.title}
                image={dish.image}
                rating={dish.rating}
                price={dish.price}
                description={dish.description}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductMenu;
