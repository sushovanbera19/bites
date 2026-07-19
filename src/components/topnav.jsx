import { useEffect } from "react";
import "../../public/styles/topnav.css";
import "../../public/styles/borderbutton.css";
import "../../public/styles/fullbutton.css";

import AOS from "aos";
import "aos/dist/aos.css";

import OIP from "../assets/icon/OIP.png";
import Borderbutton from "../components/borderbutton";
import Fullbutton from "../components/fullbutton";
import Leftside from "./layout/logo";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { MdPersonOutline } from "react-icons/md";
/* ================= Center Menu ================= */
const Centerside = () => {
    return (
        <div className="center-menu" data-aos="fade-down" data-aos-once="false">
      <ul>
        <li data-aos="fade-up" data-aos-delay="100">
          <NavLink 
            to="/" 
            style={({ isActive }) => ({
              color: isActive ? "rgb(255, 182, 10)" : "black", // active link highlight
              textDecoration: "none"
            })}
          >
            Home
          </NavLink>
        </li>
        <li data-aos="fade-up" data-aos-delay="100">
          <NavLink 
            to="/about" 
            style={({ isActive }) => ({
              color: isActive ? "rgb(255, 182, 10)" : "black", // active link highlight
              textDecoration: "none"
            })}
          >
            About Us
          </NavLink>
        </li>

        <li data-aos="fade-up" data-aos-delay="200">
          <NavLink to="/menu" style={({ isActive }) => ({ color: isActive ? "rgb(255, 182, 10)" : "black", textDecoration:"none" })}>
            Menu
          </NavLink>
        </li>

        <li data-aos="fade-up" data-aos-delay="300">
          <NavLink to="/reviews" style={({ isActive }) => ({ color: isActive ? "rgb(255, 182, 10)" : "black", textDecoration:"none" })}>
            Reviews
          </NavLink>
        </li>

        <li data-aos="fade-up" data-aos-delay="400">
          <NavLink to="/blog" style={({ isActive }) => ({ color: isActive ? "rgb(255, 182, 10)" : "black", textDecoration:"none" })}>
            Blog
          </NavLink>
        </li>

        <li data-aos="fade-up" data-aos-delay="500">
          <NavLink to="/contact" style={({ isActive }) => ({ color: isActive ? "rgb(255, 182, 10)" : "black", textDecoration:"none" })}>
            Contact Us
          </NavLink>
        </li>
      </ul>
    </div>
    );
};

/* ================= Right Side ================= */
const Rightside = () => {
    const navigate = useNavigate();
    const { totalCount } = useCart();
    const { user } = useAuth();

    return (
        <div className="Rightside-content" data-aos="fade-left"
            data-aos-once="false"
            data-aos-duration="300" >
            <div className="nav-cart-wrapper" onClick={() => navigate("/cart")}>
                <Borderbutton img={OIP} />
                {totalCount > 0 && <span className="nav-cart-badge">{totalCount}</span>}
            </div>
            <div
                className="nav-account-icon"
                onClick={() => navigate(user ? "/account" : "/login")}
                title={user ? user.name : "Login"}
            >
                <MdPersonOutline />
            </div>
            <Fullbutton content="Reserve Table" to="/contact" />
        </div>
    );
};

/* ================= Top Navigation ================= */
const Topnav = () => {

    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: "ease-in-out",
            once: true,
        });
    }, []);

    return (
        <div className="main-Topnav">
            <div data-aos="fade-right">
                <Leftside />
            </div>

            <Centerside />
            <Rightside />
        </div>
    );
};

export default Topnav;
