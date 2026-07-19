import { useState } from "react";
import Heading from "./layout/heading";
import Card from "./layout/productcard";
import "../../public/styles/Regularmenu.css";
import Fullbutton from "./fullbutton";
import Searchbutton from "./searchbtn";

const RegularMenu = () => {
  const dishes = [
    { id: 1, title: "Chicken Burger", image: "/src/assets/images/platter.jpeg", rating: 4, description: "Lorem ipsum", price: "$13.44" },
    { id: 2, title: "Pizza", image: "/src/assets/images/platter.jpeg", rating: 5, description: "Lorem ipsum", price: "$13.44" },
    { id: 3, title: "Pasta", image: "/src/assets/images/platter.jpeg", rating: 4, description: "Lorem ipsum", price: "$13.44" },
    { id: 4, title: "Sandwich", image: "/src/assets/images/platter.jpeg", rating: 3, description: "Lorem ipsum", price: "$13.44" },
    { id: 4, title: "Sandwich", image: "/src/assets/images/platter.jpeg", rating: 3, description: "Lorem ipsum", price: "$13.44" },
    { id: 4, title: "Sandwich", image: "/src/assets/images/platter.jpeg", rating: 3, description: "Lorem ipsum", price: "$13.44" },
    { id: 4, title: "Sandwich", image: "/src/assets/images/platter.jpeg", rating: 3, description: "Lorem ipsum", price: "$13.44" },
    { id: 4, title: "Sandwich", image: "/src/assets/images/platter.jpeg", rating: 3, description: "Lorem ipsum", price: "$13.44" },

  ];

  const categories = ["Burger", "Pizza", "Pasta", "Sandwich", "Drinks", "Dessert"];

  const [active, setActive] = useState("All");

  return (
    <div className="Regular-menu">
      <Heading text="Our Regular menu Pack" className="center-heading" data-aos="flip-left" />

      <div className="button-group" data-aos="fade-up">
        <Fullbutton style={{ width: '130px', gap: '5px', }}
          content="All Items"
          className={active === "All" ? "active" : ""}
          onClick={() => setActive("All")}
        />

        <div className="search-buttons">
          {categories.map((item) => (
            <Searchbutton style={{ width: '130px', gap: '5px', }}
              key={item}
              text={item}
              className={active === item ? "active" : ""}
              onClick={() => setActive(item)}
            />
          ))}
        </div>
      </div>

      <div className="popular-wrapper" style={{ marginTop: "20px" }}>
        {dishes.map((dish, index) => (   // <-- index এখানে যোগ করতে হবে
          <div
            key={dish.id}
            data-aos="flip-up"
            data-aos-delay={index * 150}    // staggered animation
            data-aos-duration="900"
            data-aos-easing="ease-out-cubic"
          >
            <Card
              title={dish.title}
              image={dish.image}
              rating={dish.rating}
              price={dish.price}
              description={dish.description}
            />
          </div>
        ))}
      </div>

    </div>
  );
};

export default RegularMenu;
