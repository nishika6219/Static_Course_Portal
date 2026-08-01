import { useNavigate } from "react-router-dom";
import booksImg from "../assets/books.png"; // ✅ correct import

function Home() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courses"); // Redirects to Courses page
  };

  return (
    <div className="hero">
      <div className="hero-text">
        <h1>Welcome to E-Learn Portal</h1>
        <p>Learn anytime, anywhere. Explore courses and enhance your skills!</p>
        <button className="cta-btn" onClick={handleClick}>Get Started</button>
      </div>
      <div className="hero-img">
        <img src={booksImg} alt="Learning" />
      </div>
    </div>
  );
}

export default Home; // ✅ don’t forget this line
