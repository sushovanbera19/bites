import "../../../public/styles/productcard.css";
import Searchbutton from "../searchbtn";
import { useNavigate } from "react-router-dom";

const Card = ({ id, title, image, rating, price, description }) => {
  const navigate = useNavigate();
  const product = { id, title, image, rating, price, description };

  const handleClick = () => {
    navigate(`/product/${id}`); // এখন ঠিকভাবে কাজ করবে
  };

  return (
    <div className="dish-card">

      {/* Image */}
      <img
        src={image}
        alt={title}
        className="dish-img"
        onClick={handleClick}
        style={{ cursor: "pointer" }}
      />

      {/* Content */}
      <div className="dish-content">
        <h3 onClick={handleClick} style={{ cursor: "pointer" }}>{title}</h3>

        <div className="rating">
          {"⭐".repeat(rating)}
          {"☆".repeat(5 - rating)}
        </div>
        <div className="product-description">
          {description}
        </div>

        {/* Price + Button Row */}
        <div className="price-row">
          <p className="price">${Number(price).toFixed(2)}</p>
          <Searchbutton cardbuttontext="Add to Cart" product={product} />
        </div>
      </div>
    </div>
  );
};

export default Card;
