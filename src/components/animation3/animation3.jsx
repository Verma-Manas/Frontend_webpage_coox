import { useEffect, useRef, useState } from 'react';
import celebrationImage from '../images/ani3.png'; // replace if needed
import './animation3.css';

const Animation3 = () => {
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

  const handleClick = (e) => {
    const ripple = document.createElement('span');
    ripple.className = 'celebration-ripple';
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
      className={`celebration-section ${isVisible ? 'celebration-animate' : ''}`}
      onClick={handleClick}
    >
      <div ref={rippleContainerRef} className="celebration-ripple-container" />

      <div className="celebration-text-box">
        <h2>For All Celebrations</h2>
        <p>
          Whether it's a baby shower, kitty party, Diwali gathering, wedding celebration,
          birthday bash, Holi hangout, or a casual get-together — we make every moment flavorful and unforgettable.
        </p>
      </div>

      <img src={celebrationImage} alt="Celebration" className="celebration-image" />
    </div>
  );
};

export default Animation3;
