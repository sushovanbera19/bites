import React from "react";
import "../../public/styles/MeetOurChefs.css";
import Fullbutton from "./fullbutton";
import Heading from "./layout/heading";
import Borderbutton from "./borderbutton";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const chefs = [
  { id: 1, name: "Jonathan Rogers", role: "Executive Chef", image: "../assets/images/chef.jpeg" },
  { id: 2, name: "Esther Howard", role: "Senior Chef", image: "../assets/images/chef.jpeg" },
  { id: 3, name: "Brooklyn Simmons", role: "Junior Chef", image: "../assets/images/chef.jpeg" },
  { id: 4, name: "Albert Flores", role: "Sous Chef", image: "../assets/images/chef.jpeg" },
];

const MeetOurChefs = () => {
  return (
    <section className="chefs-section">

      {/* Header */}
      <div className="customer-header" data-aos="fade-down" data-aos-duration="600" data-aos-easing="ease-in-out">
        <Heading text="Meet Our Chefs" />

        <div className="nextprev" data-aos="fade-left" data-aos-duration="600" data-aos-easing="ease-in-out">
          <Fullbutton iconLeft={<FaArrowLeft />} className="square-btn" />
          <Borderbutton iconRight={<FaArrowRight />} className="square-btn" />
        </div>
      </div>

      {/* Chef Cards */}
      <div className="chefs-grid">
        {chefs.map((chef, index) => (
          <div
            className="chef-card"
            key={chef.id}
            data-aos="flip-up"                  // animation for each card
            data-aos-delay={index * 150}        // staggered effect
            data-aos-duration="500"
            data-aos-easing="ease-in-out"
            data-aos-offset="120"
          >
            <img src={chef.image} alt={chef.name} />
            <h4>{chef.name}</h4>
            <p>{chef.role}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default MeetOurChefs;
