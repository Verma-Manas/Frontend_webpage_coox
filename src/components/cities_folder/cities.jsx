import '../cities_folder/cities.css';

const cities = [
  { name: 'Delhi', icon: 'https://cdn-icons-png.flaticon.com/512/2322/2322510.png' },
  { name: 'Gurugram', icon: 'https://static.thenounproject.com/png/5301313-200.png' },
  { name: 'Noida', icon: 'https://cdn-icons-png.flaticon.com/512/2322/2322510.png' },
  { name: 'Faridabad', icon: 'https://static.thenounproject.com/png/996705-200.png' },
  { name: 'Ghaziabad', icon: 'https://cdn-icons-png.flaticon.com/128/16025/16025215.png' },
  { name: 'Greater Noida', icon: 'https://cdn-icons-png.flaticon.com/512/2322/2322510.png' },
  { name: 'Bengaluru', icon: 'https://cdn-icons-png.flaticon.com/128/16025/16025215.png' },
  { name: 'Hyderabad', icon: 'https://static.thenounproject.com/png/5301313-200.png' },
  { name: 'Mumbai', icon: 'https://static.thenounproject.com/png/5301313-200.png' },
  { name: 'Kolkata', icon: 'https://static.thenounproject.com/png/996705-200.png' },
  { name: 'Pune', icon: 'https://cdn-icons-png.flaticon.com/128/16025/16025215.png' },
  { name: 'Chandigarh', icon: 'https://static.thenounproject.com/png/996705-200.png' },
  { name: 'Delhi', icon: 'https://cdn-icons-png.flaticon.com/512/2322/2322510.png' },
  { name: 'Mumbai', icon: 'https://static.thenounproject.com/png/5301313-200.png' },
  { name: 'Kolkata', icon: 'https://static.thenounproject.com/png/996705-200.png' },
  { name: 'Pune', icon: 'https://cdn-icons-png.flaticon.com/128/16025/16025215.png' },
  { name: 'Gurugram', icon: 'https://static.thenounproject.com/png/5301313-200.png' },
  { name: 'Gurugram', icon: 'https://static.thenounproject.com/png/5301313-200.png' },
  { name: 'Noida', icon: 'https://cdn-icons-png.flaticon.com/512/2322/2322510.png' },
  { name: 'Faridabad', icon: 'https://static.thenounproject.com/png/996705-200.png' },
  { name: 'Noida', icon: 'https://cdn-icons-png.flaticon.com/512/2322/2322510.png' },
  { name: 'Faridabad', icon: 'https://static.thenounproject.com/png/996705-200.png' },
  { name: 'Mumbai', icon: 'https://static.thenounproject.com/png/5301313-200.png' },
  { name: 'Kolkata', icon: 'https://static.thenounproject.com/png/996705-200.png' },
];

const CityGrid = () => (
  <div className="city-section">
    <h2>Serving in</h2>
    <p>20+ cities and counting</p>
    <div className="city-grid">
      {cities.map((city, idx) => (
        <div className="city-card" key={idx}>
          <img src={city.icon} alt={city.name} className="city-icon" />
          <p>{city.name}</p>
        </div>
      ))}
    </div>
  </div>
);

export default CityGrid;
