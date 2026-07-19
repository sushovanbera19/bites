import { useNavigate } from "react-router-dom";

const Fullbutton = ({ content, iconLeft, style, className = "", to }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to); // route change
    }
  };

  return (
    <div className="Fullbutton">
      <button
        style={style}
        className={className}
        onClick={handleClick} // click handle
      >
        {iconLeft && <span>{iconLeft}</span>}
        {content}
      </button>
    </div>
  );
};

export default Fullbutton;
