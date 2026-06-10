import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      <div
        className="landing-page"
        style={{ display: showProductList ? 'none' : 'flex' }}
      >
        <div className="landing-content">
          <h1>Welcome To Paradise Nursery</h1>
          <div className="divider"></div>
          <p>Where Green Meets Serenity</p>
          <div className="aboutus_container">
            <AboutUs />
          </div>
          <button onClick={handleGetStartedClick} className="get-started-button">
            Get Started
          </button>
        </div>
      </div>
      <div
        className="product-list-container"
        style={{ display: showProductList ? 'block' : 'none' }}
      >
        <ProductList onHomeClick={() => setShowProductList(false)} />
      </div>
    </div>
  );
}

export default App;