import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ margin: "10px" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/courses">Courses</Link> |{" "}
      <Link to="/about">About</Link> |{" "}
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Navbar;
