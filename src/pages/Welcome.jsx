import Navbar from "../components/Navbar";
import img from "../assets/images/image.png";
import img1 from "../assets/images/img.png";
import "../styles/Welcome.css";

const Welcome = () => {
  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="hero-text">
          <h1>Perfect Website for Every Agency</h1>
          <p>Design better and spend less time</p>
          <p>The future of WordPress solutions</p>
        </div>

        <div className="hero-img">
          <img src={img} alt="agency" />
        </div>
      </div>

      <div className="cards">
        <div className="card"style={{ backgroundImage: `url(${img})` }}></div>
        <div className="card"style={{ backgroundImage: `url(${img1})` }}></div>
      </div>
    </>
  );
};

export default Welcome;
