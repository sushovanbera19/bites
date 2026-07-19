import { NavLink } from "react-router-dom";


const Leftside = () => {
  return (
    <div className="Leftside-content">
      <NavLink to="/">
        <img
          src="/src/assets/images/pngtree-restaurant-logo-png-image_7932128.png"
          alt="logo"
        />
      </NavLink>
      <h3>Bites & Bean</h3>
    </div>
  );
};

export default Leftside;
