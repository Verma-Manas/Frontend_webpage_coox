import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <h2>ChefMate</h2>
          <p>Delivering excellence, one plate at a time.</p>
        </div>
        <div className="footer-right">
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#team">Our Team</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} ChefMate. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
