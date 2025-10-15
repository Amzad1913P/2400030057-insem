import React, { useState } from "react";
import "./ProductPopup.css";

const App = () => {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "$999",
      img: "/download.jpeg",
      desc: "A high-performance laptop perfect for students."
    },
    {
      id: 2,
      name: "Headphones",
      price: "$199",
      img: "/headphone.jpeg",
      desc: "Comfortable headphones with noise cancellation."
    },
    {
      id: 3,
      name: "Mouse",
      price: "$549",
      img: "/mouse.jpeg",
      desc: "High DPI mouse with multiple modes."
    }
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="container">
      <h2>Product List</h2>

      <div className="product-list">
        {products.map((p) => (
          <div
            key={p.id}
            className="product-card"
            onClick={() => setSelectedProduct(p)}
          >
            <h3>{p.name}</h3>
            <p>{p.price}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup">
          <div className="popup-content">
            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>
            <img src={selectedProduct.img} alt={selectedProduct.name} />
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.desc}</p>
            <p>
              <strong>Price:</strong> {selectedProduct.price}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
