import Fullbutton from "./fullbutton";
import Heading from "./layout/heading";
import "../../public/styles/Doyouhave.css";

const Doyouhave = () => {
  return (
    <div className="dinner-section">

      {/* Left Content */}
      <div
        className="dinner-content"
        data-aos="fade-right"
        data-aos-offset="500"
        data-aos-once="false"
        
      >
        <Heading text="Do You Have Any Dinner plan Today? Reserve Your Table" />

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis odio,
          consequatur atque culpa eaque dolor necessitatibus dolore quam qui repellendus
          beatae numquam.
        </p>

        <Fullbutton content="Make Reservation" />
      </div>

      {/* Right Image */}
      <div
        className="dinner-image"
        data-aos="fade-left"
        data-aos-offset="500"
        data-aos-once="false"
      >
        <img
          src="/src/assets/images/Gemini_Generated_Image_p67pcgp67pcgp67p-removebg-preview.png"
          alt="Dinner"
        />
      </div>

    </div>
  );
};

export default Doyouhave;
