import './homepage.css';

import cookImg from '../images/d3.png';
import bartenderImg from '../images/d4.png';
import cleanerImg from '../images/d5.png';
const teamMembers = [
  {
    id: 1,
    name: 'Bartender',
    image: bartenderImg,
    description: 'Expert in cocktails and beverages.',
  },
  {
    id: 2,
    name: 'Cook',
    image: cookImg,
    description: 'Delicious home-style & gourmet dishes.',
  },
  {
    id: 3,
    name: 'Kitchen Cleaner',
    image: cleanerImg,
    description: 'Maintains spotless and hygienic kitchens.',
  },
];

const Cards = () => {
  return (
    <div className="cards-wrapper">
        <br/>
      <h2 className="section-heading">Meet Our Team</h2>
      <div className="cards-container">
        {teamMembers.map((member) => (
          <div key={member.id} className="card">
            <img src={member.image} alt={member.name} className="card-img" />
            <div className="card-content">
              <h3 className="card-title">{member.name}</h3>
              <p className="card-desc">{member.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;
