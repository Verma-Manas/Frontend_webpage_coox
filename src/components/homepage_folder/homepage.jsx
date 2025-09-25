// src/pages/Homepage.jsx
import homevid from '../images/a.mp4';
import './homepage.css';
function Homepage() {
  return (
    <div className="homepage">
      <video
        className="bg-video"
        src={homevid} // Replace with your actual path
        autoPlay
        loop
        muted
        playsInline
      ></video>

      <div className="overlay-text">
        <h1>Welcome to Coox</h1>
        <p>Book professional chefs for your home events</p>
      </div>
    </div>
  );
}

export default Homepage;
