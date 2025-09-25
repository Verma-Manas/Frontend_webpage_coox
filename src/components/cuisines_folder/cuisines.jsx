import './cuisines.css';

const cuisines = [
  {
    name: "North Indian",
    img: "https://st2.depositphotos.com/5653638/11520/i/950/depositphotos_115208152-stock-photo-indian-thali-indian-food-thali.jpg",
  },
  {
    name: "Chinese",
    img: "https://res.cloudinary.com/purnesh/image/upload/w_1080,f_auto/thali-king.jpg",
  },
  {
    name: "Italian & American",
    img: "https://orderisda.org/wp-content/uploads/2015/07/iStock_000044700176_Medium-scaled.jpg",
  },
  {
    name: "Continental",
    img: "https://hogr.app/blog/wp-content/uploads/2024/02/image-3.png",
  },
  {
    name: "Live Barbecue",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQII--kzilpKKgOilA4n7VlaSR5DXq-iHGXlw&s",
  },
  {
    name: "South Indian",
    img: "https://www.easeindiatrip.com/blog/wp-content/uploads/2025/05/South-India-Famous-Food.jpg",
  },
  {
    name: "Thai & Mexican",
    img: "https://images.immediate.co.uk/production/volatile/sites/30/2022/10/Pork-carnitas-b94893e.jpg?resize=900%2C471",
  },
  {
    name: "Vrat ka Khana",
    img: "https://suhana.com/cdn/shop/articles/Upwas-Blog-2-1.png?v=1709544706",
  },
];

const Cuisines = () => {
  return (
    <section className="cuisine-section">
      <div className="cuisine-header">
        <h2>Explore Our Cuisines</h2>
        <p>From traditional Indian flavors to global delights — choose from 15+ cuisines and 500+ dishes</p>
      </div>
      <div className="cuisine-grid">
        {cuisines.map((item, index) => (
          <div key={index} className="cuisine-card">
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
          </div>
        ))}
      </div>
      <div className="menu-btn">
        <button>View Full Menu</button>
      </div>
    </section>
  );
};

export default Cuisines;
