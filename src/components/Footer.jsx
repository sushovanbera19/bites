import React from 'react';
import '../../public/styles/Footer.css'; 
import Leftside from './layout/logo';

const Footer = () => {
  return (
    <footer className="footer-container">

      <div className="footer-content">

        {/* Brand Section */}
        <div className="footer-brand" data-aos="fade-down" data-aos-duration="600" data-aos-easing="ease-in-out">
          <Leftside/>
          <hr className="brand-divider" />
        </div>

        {/* Columns */}
        <div className="footer-columns">
          
          {/* Column 1: Newsletter & Socials */}
          <div className="footer-column newsletter-section"
               data-aos="fade-up" data-aos-delay="100" data-aos-duration="500" data-aos-easing="ease-in-out">
            <h3 className="column-title bold-title">Subscribe Our Newsletter</h3>
            <div className="email-input-group">
              <input type="email" placeholder="Enter Your Email" className="email-input" />
              <button className="subscribe-button">
                <span className="arrow-icon">→</span>
              </button>
            </div>
            <div className="social-links">
              <a href="#" className="social-icon-link">f</a>
              <a href="#" className="social-icon-link">t</a>
              <a href="#" className="social-icon-link colored-icon">ig</a>
              <a href="#" className="social-icon-link colored-icon">y</a>
            </div>
          </div>

          {/* Column 2: Service */}
          <div className="footer-column link-column"
               data-aos="fade-up" data-aos-delay="200" data-aos-duration="500" data-aos-easing="ease-in-out">
            <h3 className="column-title bold-title">Service</h3>
            <ul>
              <li><a href="#">Online Order</a></li>
              <li><a href="#">Pre-Reservation</a></li>
              <li><a href="#">24/7 Services</a></li>
              <li><a href="#">Foodie Place</a></li>
              <li><a href="#">Super Chefs</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="footer-column link-column"
               data-aos="fade-up" data-aos-delay="300" data-aos-duration="500" data-aos-easing="ease-in-out">
            <h3 className="column-title bold-title">Quick Links</h3>
            <ul>
              <li><a href="#">Menu</a></li>
              <li><a href="#">Reviews</a></li>
              <li><a href="#">Blogs</a></li>
              <li><a href="#">Reserve Table</a></li>
              <li><a href="#">Order Foods</a></li>
            </ul>
          </div>

          {/* Column 4: About */}
          <div className="footer-column link-column"
               data-aos="fade-up" data-aos-delay="400" data-aos-duration="500" data-aos-easing="ease-in-out">
            <h3 className="column-title bold-title">About</h3>
            <ul>
              <li><a href="#">Our Story</a></li>
              <li><a href="#">Benefits</a></li>
              <li><a href="#">Career</a></li>
              <li><a href="#">Our Chefs</a></li>
            </ul>
          </div>

          {/* Column 5: Help */}
          <div className="footer-column link-column"
               data-aos="fade-up" data-aos-delay="500" data-aos-duration="500" data-aos-easing="ease-in-out">
            <h3 className="column-title bold-title">Help</h3>
            <ul>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Support</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
