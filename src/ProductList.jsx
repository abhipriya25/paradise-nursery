import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", description: "Produces oxygen at night, improving air quality.", cost: "$15" },
        { name: "Spider Plant", image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg", description: "Filters formaldehyde and xylene from the air.", cost: "$12" },
        { name: "Peace Lily", image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg", description: "Removes mold spores and purifies the air.", cost: "$18" },
        { name: "Boston Fern", image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg", description: "Adds humidity to the air and removes toxins.", cost: "$20" },
        { name: "Rubber Plant", image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850835_1280.jpg", description: "Easy to grow and effective at removing toxins.", cost: "$17" },
        { name: "Aloe Vera", image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg", description: "Purifies air and has healing properties.", cost: "$14" },
      ],
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        { name: "Lavender", image: "https://cdn.pixabay.com/photo/2019/07/15/18/28/lavender-4340174_1280.jpg", description: "Calming scent, promotes relaxation.", cost: "$20" },
        { name: "Jasmine", image: "https://cdn.pixabay.com/photo/2017/06/17/21/04/jasmine-2412966_1280.jpg", description: "Sweet fragrance, promotes good sleep.", cost: "$18" },
        { name: "Rosemary", image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg", description: "Invigorating scent, often used in cooking.", cost: "$15" },
        { name: "Mint", image: "https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg", description: "Refreshing aroma, used in teas and cooking.", cost: "$12" },
        { name: "Lemon Balm", image: "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg", description: "Citrusy scent, relieves stress and anxiety.", cost: "$14" },
        { name: "Hyacinth", image: "https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg", description: "Strong floral scent, perfect for spring.", cost: "$22" },
      ],
    },
    {
      category: "Insect Repellent Plants",
      plants: [
        { name: "Citronella", image: "https://cdn.pixabay.com/photo/2019/07/07/14/12/citronella-4322361_1280.jpg", description: "Natural mosquito repellent.", cost: "$16" },
        { name: "Basil", image: "https://cdn.pixabay.com/photo/2016/07/24/20/48/tomato-1539541_1280.jpg", description: "Repels flies and mosquitoes.", cost: "$11" },
        { name: "Marigold", image: "https://cdn.pixabay.com/photo/2022/02/22/05/16/marigold-7027141_1280.jpg", description: "Keeps aphids and mosquitoes away.", cost: "$13" },
        { name: "Geraniums", image: "https://cdn.pixabay.com/photo/2012/04/26/21/51/flowerpot-43270_1280.jpg", description: "Repels mosquitoes and leafhoppers.", cost: "$19" },
        { name: "Catnip", image: "https://cdn.pixabay.com/photo/2015/07/02/20/57/cat-829576_1280.jpg", description: "Repels mosquitoes effectively.", cost: "$10" },
        { name: "Lemongrass", image: "https://cdn.pixabay.com/photo/2019/07/07/14/26/lemongrass-4322417_1280.jpg", description: "Contains citronella, repels insects.", cost: "$21" },
      ],
    },
  ];

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart(prev => ({ ...prev, [product.name]: true }));
  };

  return (
    <div>
      <div className="navbar" style={styleObj}>
        <div className="tag">
          <div className="luxury">
            <img src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png" alt="logo" />
            <a href="/" onClick={(e) => e.preventDefault()}>
              <div>
                <h3 style={{ color: 'white' }}>Paradise Nursery</h3>
                <i style={{ color: 'white' }}>Where Green Meets Serenity</i>
              </div>
            </a>
          </div>
        </div>
        <div style={styleObjUl}>
          <div><a href="#" onClick={handleHomeClick} style={styleA}>Home</a></div>
          <div><a href="#" onClick={handlePlantsClick} style={styleA}>Plants</a></div>
          <div>
            <a href="#" onClick={handleCartClick} style={styleA}>
              <h1 className="cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="68" height="68" viewBox="0 0 256 256" fill="none">
                  <rect width="156" height="156" fill="none" />
                  <circle cx="80" cy="216" r="12" />
                  <circle cx="184" cy="216" r="12" />
                  <path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L39.6,32.5A8,8,0,0,0,31.9,26.7H8" fill="none" stroke="#faf9f9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <text x="100" y="130" fontSize="100" fill="white">{totalQuantity}</text>
                </svg>
              </h1>
            </a>
          </div>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1><div>{category.category}</div></h1>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <div className="product-title">{plant.name}</div>
                    <div className="product-description">{plant.description}</div>
                    <div className="product-cost">{plant.cost}</div>
                    <button
                      className="product-button"
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                      style={addedToCart[plant.name] ? { backgroundColor: 'grey', cursor: 'not-allowed' } : {}}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

const styleObj = {
  backgroundColor: '#4CAF50',
  color: '#fff',
  padding: '15px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '20px',
};
const styleObjUl = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '1100px',
};
const styleA = {
  color: 'white',
  fontSize: '30px',
  textDecoration: 'none',
};

export default ProductList;