import React, { useEffect } from "react";
import "../../public/styles/Banner.css";
import "../../public/styles/fullbutton.css";
import "../../public/styles/Searchbutton.css";

import Fullbutton from "../components/fullbutton";
import Searchbutton from "../components/searchbtn";

import { FaSearch } from "react-icons/fa";

import AOS from "aos";
import "aos/dist/aos.css";

import dessertImg from "../../src/assets/images/desart.jpeg";
import drinksImg from "../../src/assets/images/pngtree-summer-drink-rounded-png-image_6506395.jpg";
import platterImg from "../../src/assets/images/platter.jpeg";
import snacksImg from "../../src/assets/images/sankes.jpeg";
import dishesImg from "../../src/assets/images/dishes.png";

/* ================= Banner Component ================= */
const Banner = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  /* ---------- Vertical Button ---------- */
  const VerticalButton = ({ content, img, style, onClick, delay }) => {
    return (
      <button
        style={style}
        onClick={onClick}
        data-aos="fade-left"
        data-aos-delay={delay}
      >
        {img && (
          <img src={img} alt="icon" className="vartical-btn-img" />
        )}
        {content && (
          <span className="vartical-btn-text">{content}</span>
        )}
      </button>
    );
  };

  return (
    <div className="banner">
      <div className="banner-over">

        {/* ---------- Text Section ---------- */}
        <h4 data-aos="fade-up">
          We Serve The Test <br />
          You Love
          <img
            src="/src/assets/images/emoji.jpg"
            alt="emoji"
            style={{ width: "30px", marginLeft: "5px" }}
          />
        </h4>

        <p data-aos="fade-up" data-aos-delay="100">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
        <p data-aos="fade-up" data-aos-delay="200">
          Corrupti, neque quia tempora excepturi corporis velit nulla temporibus itaque nisi.
        </p>
        <p data-aos="fade-up" data-aos-delay="300">
          Maxime sint qui voluptas consequuntur asperiores consequatur ut molestias iste nulla!
        </p>

        {/* ---------- Buttons ---------- */}
        <div className="explore-food-button" data-aos="zoom-in" data-aos-delay="400">
          <Fullbutton content="Explore Food" />
          <Searchbutton
            style={{ width: "130px", gap: "5px" }}
            text="Search"
            icon={<FaSearch />}
          />
        </div>
      </div>

      {/* ---------- Right Side Vertical Buttons ---------- */}
      <div className="vertical-buttons">
        <VerticalButton content="Dishes" img={dishesImg} delay="100" />
        <VerticalButton content="Dessert" img={dessertImg} delay="200" />
        <VerticalButton content="Drinks" img={drinksImg} delay="300" />
        <VerticalButton content="Platter" img={platterImg} delay="400" />
        <VerticalButton content="Snacks" img={snacksImg} delay="500" />
      </div>
    </div>
  );
};

export default Banner;
