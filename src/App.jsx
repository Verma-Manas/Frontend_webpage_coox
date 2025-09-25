// src/App.jsx
import './App.css';
import Animation1 from './components/animation1/animation1';
import Animation2 from './components/animation2/animation2';
import Animation3 from './components/animation3/animation3';
import Celebrations from './components/celebrate_folder/celebrate';
import CityGrid from './components/cities_folder/cities';
import Cuisines from './components/cuisines_folder/cuisines';
import Footer from './components/footer_folder/footer';
import Cards from './components/homepage_folder/cards';
import Homepage from './components/homepage_folder/homepage';
import Navbar from './components/navbar_folder/navbar';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Homepage/>
      <Cards/>
      <Animation1/>
      <CityGrid/>
      <Animation2/>
      <br/>
      <Cuisines/>
      <Animation3/>
      <Celebrations/>
      <Footer/>
    </div>
  );
}

export default App;
