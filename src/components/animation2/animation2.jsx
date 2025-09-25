import { useEffect, useRef, useState } from 'react';
import chefImage from '../images/ani2.png';
import './animation2.css';

const Animation2 = () => {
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

  // Handle Click for Ripple
  const handleClick = (e) => {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    rippleContainerRef.current.appendChild(ripple);

    // Remove ripple after animation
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
      <div className="text-box">
        <h2>Crafting the Perfect Pour</h2>
        <p>
          Watch our bartender stir, shake, and serve liquid magic — blending precision with passion.
          <br />
          Every cocktail tells a story, one sip at a time.
        </p>
      </div>
      <img src={chefImage} alt="Bartender" className="chef-image" />
    </div>
  );
};

export default Animation2;
