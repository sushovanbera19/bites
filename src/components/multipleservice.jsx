import Heading from "./layout/heading";
import Fullbutton from "./fullbutton";
import "../../public/styles/Multipleservice.css"; // নতুন CSS ফাইল

const Multipleservice = () => {
const services = [
  { img: "../assets/images/dishes.png", text: "Online Order" },
  { img: "../assets/images/dishes.png", text: "Fast Delivery" },
  { img: "../assets/images/dishes.png", text: "24/7 Support" },
  { img: "../assets/images/dishes.png", text: "Quality Food" },
  { img: "../assets/images/dishes.png", text: "Special Offers" },
  { img: "../assets/images/dishes.png", text: "Custom Orders" },
];
  return (
    <div className="Mulservice">
      <div className="Mulservice-img" data-aos="Z">
        <img
          src="/src/assets/images/service iamge.png"
          alt="Service"
        />
      </div>

      <div className="Mulservice-content" data-aos="fade-left">
        <Heading text="We Are more Than Multiple Services" />
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellat
          iusto corporis recusandae quia quaerat itaque molestiae. Explicabo,
          asperiores magni. Dolorem veritatis, inventore illum laborum numquam
          tempore reiciendis vitae labore quo.
        </p>
        <div className="service-type-container">
          {services.map((service, index) => (
            <div className="service-type-button" key={index}>
              <img src={service.img} alt={service.text} />
              <span>{service.text}</span>
            </div>
          ))}
        </div>
        <Fullbutton content="About Us" to="/about"  />
      </div>
    </div>
  );
};

export default Multipleservice;
