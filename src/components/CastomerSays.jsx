import "../../public/styles/CustomerSay.css";
import Heading from "./layout/heading";
import Fullbutton from "./fullbutton";
import Borderbutton from "./borderbutton";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const CustomerSay = () => {
  const reviews = [
    {
      id: 1,
      text: "You might expect customers to have similar opinions, but we found that each review had something unique.",
      name: "Sushant Nagpaul",
      image: "../assets/images/profile.jpeg",
    },
    {
      id: 2,
      text: "They provide great service and quality food. The atmosphere is amazing and staff is very friendly.",
      name: "Sushant Nagpaul",
      image: "../assets/images/profile.jpeg",
    },
    {
      id: 3,
      text: "Best dining experience ever! Highly recommended for family dinners and special occasions.",
      name: "Sushant Nagpaul",
      image: "../assets/images/profile.jpeg",
    },
  ];

  return (
    <section className="customer-section">

      {/* Header */}
      <div className="customer-header" data-aos="fade-down" data-aos-duration="700">
        <Heading text="What Our Customer Says?" />

        <div className="nextprev" data-aos="fade-left" data-aos-duration="700">
          <Fullbutton iconLeft={<FaArrowLeft />} className="square-btn" />
          <Borderbutton iconRight={<FaArrowRight />} className="square-btn" />
        </div>
      </div>

      {/* Cards */}
      <div className="customer-cards">
        {reviews.map((item, index) => (
          <div
            className="customer-card"
            key={item.id}
            data-aos="fade-up"                 // each card animation
            data-aos-delay={index * 150}       // stagger effect
            data-aos-duration="600"
             data-aos-offset="120"
          >
            <p>{item.text}</p>

            <div className="customer-user">
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerSay;
