import { useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Card from "../components/layout/productcard";
import "../../public/styles/DishesSlider.css";
import Heading from "./layout/heading";
import Fullbutton from "./fullbutton";
import Borderbutton from "./borderbutton";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import AOS from "aos";
import "aos/dist/aos.css";

const Populardish = () => {
    const sliderRef = useRef(null);

    useEffect(() => {
        AOS.init({
            duration: 900,
            easing: "ease-in-out",
            once: true,
        });
    }, []);

    const dishes = [
        {
            id: 1,
            title: "Chicken Burger",
            image: "/src/assets/images/platter.jpeg",
            rating: 4,
            description:
                "Free pasta images to use in your next project. Browse amazing images uploaded by the Pixabay community.",
            price: "$13.44",
        },
        {
            id: 2,
            title: "Pizza",
            image: "/src/assets/images/platter.jpeg",
            rating: 5,
            description:
                "Free pasta images to use in your next project. Browse amazing images uploaded by the Pixabay community.",
            price: "$13.44",
        },
        {
            id: 3,
            title: "Pasta",
            image: "/src/assets/images/platter.jpeg",
            rating: 4,
            description:
                "Free pasta images to use in your next project. Browse amazing images uploaded by the Pixabay community.",
            price: "$13.44",
        },
        {
            id: 4,
            title: "Sandwich",
            image: "/src/assets/images/platter.jpeg",
            rating: 3,
            description:
                "Free pasta images to use in your next project. Browse amazing images uploaded by the Pixabay community.",
            price: "$13.44",
        },
    ];
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false, // hide default arrows
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 1 } },
        ],
    };
    return (
        <div className="popular-section">

            {/* ---------- Heading ---------- */}
            <div data-aos="fade-up">
                <Heading text="Popular Dishes" className="popular-wrapper-heading" />
            </div>

            {/* ---------- Next Prev Buttons ---------- */}
            <div className="nextprev" data-aos="fade-left" data-aos-delay="200">
                <Fullbutton
                    iconLeft={<FaArrowLeft />}
                    className="square-btn" onClick={() => sliderRef.current.slickPrev()}
                />
                <Borderbutton
                    iconRight={<FaArrowRight />}
                    className="square-btn"onClick={() => sliderRef.current.slickNext()}/>
            </div>

            {/* ---------- Cards ---------- */}
            <div className="popular-wrapper">
                {dishes.map((dish, index) => (
                    <div
                        key={dish.id}
                        data-aos="flip-up"
                        data-aos-delay={index * 150}
                        data-aos-duration="900"
                        data-aos-easing="ease-out-cubic">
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

export default Populardish;
