// src/components/Navbar.jsx
import './navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">Coox</div>
        <span className="phone">📞 +91-9876543210</span>
      </div>

      <div className="navbar-right">
        <a href="#" className="nav-link">Products/Services</a>
        <a href="#" className="nav-link">About Us</a>
        <a href="#" className="nav-link">Login</a>
        <a href="#" className="nav-link profile-btn">Profile</a>
      </div>
    </nav>
  );
};

export default Navbar;
