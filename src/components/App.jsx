import React, { useState } from 'react';

// --- Sample Product Data ---
const PRODUCTS = [
  {
    id: 1,
    name: 'KL T-Shirt',
    price: 15.99,
    shortDescription: 'Comfortable cotton tee with KL logo.',
    extendedDescription: 'Premium quality cotton t-shirt. Available in S, M, L, XL. Perfect for campus life and casual wear. Durable print and soft feel.',
    imageUrl: 'tshirt.jpg' // Placeholder URL
  },
  {
    id: 2,
    name: 'KL Water Bottle',
    price: 9.50,
    shortDescription: 'Eco-friendly stainless steel bottle.',
    extendedDescription: 'Keep hydrated with this 500ml stainless steel water bottle. Features a secure cap and the KL University crest. Great for the gym and classes.',
    imageUrl: 'bottle.jpg' // Placeholder URL
  },
  {
    id: 3,
    name: 'KL Notebook',
    price: 4.99,
    shortDescription: 'A5 size spiral notebook for notes.',
    extendedDescription: '100-page, A5 spiral-bound notebook. Ideal for lectures and assignments. High-quality paper prevents ink bleed-through.',
    imageUrl: 'notebook.jpg' // Placeholder URL
  }
];

// --- ProductDetailPopup Component (The Modal) ---
const ProductDetailPopup = ({ product, onClose }) => {
  if (!product) return null; // Don't render if no product is selected

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-button" onClick={onClose}>&times;</button>
        <h2>{product.name}</h2>
        <div className="product-details-container">
          <img src={product.imageUrl} alt={product.name} className="product-image" />
          <div className="text-details">
            <p className="price">\$${product.price.toFixed(2)}</p>
            <p>{product.extendedDescription}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- ProductList Component ---
const ProductList = ({ products, onProductClick }) => {
  return (
    <div className="product-list-container">
      <h1>KL University Store</h1>
      <div className="products-grid">
        {products.map(product => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => onProductClick(product)} // Open popup on click
          >
            <h3>{product.name}</h3>
            <p className="price">\$${product.price.toFixed(2)}</p>
            <p className="short-desc">{product.shortDescription}</p>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- App Component (The Main Container) ---
const App = () => {
  // State to manage pop-up visibility and selected product details
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedProduct(null); // Optional: clear selected product data
  };

  return (
    <div className="app-container">
      <ProductList products={PRODUCTS} onProductClick={handleProductClick} />

      {/* Render the popup only if isPopupOpen is true */}
      {isPopupOpen && (
        <ProductDetailPopup 
          product={selectedProduct} 
          onClose={handleClosePopup} 
        />
      )}
    </div>
  );
};

export default App;
// Note: In a full React project, you'd render <App /> in index.js/main.jsx