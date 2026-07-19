import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Searchbutton = ({ icon, text, style, cardbuttontext, product, goToCart = false }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleClick = (e) => {
    e.stopPropagation();
    if (product) {
      addToCart(product, 1);
    }
    if (goToCart) {
      navigate("/cart");
    }
  };

  return (
    <div className="search-button">
      <button style={style} onClick={handleClick}>
        {icon} {text} {cardbuttontext}
      </button>
    </div>
  );
};

export default Searchbutton;
