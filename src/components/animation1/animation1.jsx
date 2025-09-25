import { useEffect, useRef, useState } from 'react';
import chefImage from '../images/ani1.png';
import './animation1.css';

const Animation1 = () => {
  const sectionRef = useRef(null);
  const rippleContainerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // Ripple effect handler
  const handleClick = (e) => {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    rippleContainerRef.current.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 1000);
  };

  return (
    <div
      ref={sectionRef}
      className={`animation-section ${isVisible ? 'animate' : ''}`}
      onClick={handleClick}
    >
      <div ref={rippleContainerRef} className="ripple-container" />
      <img src={chefImage} alt="Chef" className="chef-image" />
      <div className="text-box">
        <h2>Professional at Work</h2>
        <p>
          Our chef transforms fresh ingredients into unforgettable dishes — crafted with precision, passion, and flair.
          Taste the art behind every creation. <br />
          Every plate tells a story of flavor and finesse.
        </p>
      </div>
    </div>
  );
};

export default Animation1;
