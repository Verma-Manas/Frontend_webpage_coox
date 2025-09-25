import '../celebrate_folder/celebrate.css';

const celebrations = [
  {
    name: "Birthday Party",
    img: "https://media.istockphoto.com/id/1154066614/photo/happy-birthday-to-you-concept.jpg?s=612x612&w=0&k=20&c=laWMYxECOwx3R9pB07O2Ip11IRa_y-LdsUzO99BmqSk=",
  },
  {
    name: "House Party",
    img: "https://media.istockphoto.com/id/1553480547/photo/big-indian-family-celebrating-diwali-family-gathered-together-on-a-dinner-table-in-a-backyard.jpg?s=612x612&w=0&k=20&c=AVhe2V1AANNSQY3AN0FOEbszAvmzU9OD4OQboucjTQg=",
  },
  {
    name: "Pooja Ceremony",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY8FyZFF5GZRwsgUKk_rPqFVxYeh9U_LubBg&s",
  },
  {
    name: "Baby Shower",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR08iBPVj3OH_tfyzorhXlKfXClm8c3_N7jwA&s",
  },
  {
    name: "Kitty Party",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAE45y2FM42AIGgQBw4DF71io6P-YhNtsEuA&s",
  },
  {
    name: "Corporate Event",
    img: "https://media.istockphoto.com/id/1409520341/photo/group-of-young-people-discussing-in-the-co-working-office.jpg?s=612x612&w=0&k=20&c=MMScAoIbvQebCJ3dhr8pZ1izzuWxW_pBJ4yJ1KQfwpM=",
  },
  {
    name: "High Tea",
    img: "https://www.shutterstock.com/image-photo/indian-ethnicity-drinking-cafe-break-260nw-504056443.jpg",
  },
  {
    name: "Weekend Chill",
    img: "https://media.istockphoto.com/id/1411658765/photo/young-woman-reading-at-home.jpg?s=612x612&w=0&k=20&c=O5K5EdxfDSUSSfZQBYrcgYkJBq-i9yq0HkcggmyIHLA=",
  },
];

const Celebrations = () => {
  return (
    <section className="cuisine-section">
      <div className="cuisine-header">
        <h2>Plan a Celebration</h2>
        <p>From spiritual ceremonies to fun get-togethers — choose the perfect occasion and let us handle the food</p>
      </div>
      <div className="cuisine-grid">
        {celebrations.map((item, index) => (
          <div key={index} className="cuisine-card">
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
          </div>
        ))}
      </div>
      <div className="menu-btn">
        <button>Explore Services</button>
      </div>
    </section>
  );
};

export default Celebrations;
