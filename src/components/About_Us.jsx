import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/about.css";

import banner from "../assets/images/Banner.jpeg";
import chef from "../assets/images/chef.jpeg";
import platter from "../assets/images/platter.jpeg";
import Heading from "./layout/heading";
import Fullbutton from "./fullbutton";

const stats = [
  { label: "Years of Experience", value: "12+" },
  { label: "Signature Dishes", value: "80+" },
  { label: "Happy Customers", value: "25K+" },
  { label: "Awards Won", value: "9" },
];

const values = [
  {
    title: "Fresh Ingredients",
    text: "We source produce daily from trusted local farms to keep every plate fresh and full of flavor.",
  },
  {
    title: "Skilled Chefs",
    text: "Our kitchen is led by chefs with decades of combined experience across global cuisines.",
  },
  {
    title: "Warm Hospitality",
    text: "From the moment you walk in — or your order arrives — we want you to feel right at home.",
  },
];

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  return (
    <div className="about-page">
      <section className="about-hero" data-aos="fade-up">
        <div className="about-hero-text">
          <Heading text="About " Regheading="Us" />
          <p>
            Bites &amp; Bean started as a small family kitchen with one simple
            goal — serve honest, delicious food made with care. Over the
            years we've grown into a favorite neighborhood restaurant, but
            that original goal has never changed.
          </p>
          <Fullbutton content="Explore Our Menu" to="/menu" />
        </div>
        <div className="about-hero-image" data-aos="zoom-in" data-aos-delay="200">
          <img src={banner} alt="Restaurant interior" />
        </div>
      </section>

      <section className="about-stats" data-aos="fade-up">
        {stats.map((stat) => (
          <div className="stat-box" key={stat.label}>
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="about-story">
        <div className="about-story-image" data-aos="fade-right">
          <img src={chef} alt="Our chef at work" />
        </div>
        <div className="about-story-text" data-aos="fade-left">
          <h3>
            Our <span>Story</span>
          </h3>
          <p>
            What began as a single small table restaurant in 2014 has grown
            into a full-service dining and delivery experience. We still
            cook every dish the same way we did on day one — fresh, made to
            order, and with a lot of heart.
          </p>
          <p>
            Today, Bites &amp; Bean serves thousands of guests every month,
            both in-house and through online delivery, without ever losing
            sight of what got us here: good food, honestly made.
          </p>
        </div>
      </section>

      <section className="about-values">
        <h3 className="section-title" data-aos="fade-up">
          What We <span>Stand For</span>
        </h3>
        <div className="values-grid">
          {values.map((val, i) => (
            <div
              className="value-card"
              key={val.title}
              data-aos="fade-up"
              data-aos-delay={i * 150}
            >
              <h4>{val.title}</h4>
              <p>{val.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta" data-aos="zoom-in">
        <img src={platter} alt="Signature platter" />
        <div className="about-cta-overlay">
          <h3>Hungry already?</h3>
          <p>Order online or reserve a table for your next visit.</p>
          <div className="about-cta-buttons">
            <Fullbutton content="Order Now" to="/menu" />
            <Fullbutton content="Contact Us" to="/contact" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
