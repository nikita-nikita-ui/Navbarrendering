import { Link } from "react-router-dom";
import AdminButton from "./AdminButton";
import "./../styles/Welcome.css";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">Fast</h2>
<div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/about" className="nav-item">About</Link>
        <Link to="/contact" className="nav-item">Contact</Link>
      </div>
      <div className="nav-right">
        <AdminButton />
      </div>
    </nav>
  );
};

export default Navbar;
