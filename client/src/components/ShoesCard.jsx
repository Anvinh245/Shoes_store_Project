import React from 'react';
import { Link } from 'react-router-dom';
import './ShoesCard.css';

const ShoesCard = ({ product }) => {
  return (
    <Link to={`/products/${product.id}`} className="shoes-card-link">
      <div className="shoes-card-container">
        <img
          src={`http://localhost:5000${product.image}`}
          alt={product.name}
          className="shoes-card-img"
        />

        <h3 className="shoes-card-name">{product.name}</h3>

        <p className="shoes-card-desc">
          {product.description}
        </p>

        <p className="shoes-card-price">
          Price: ${product.price.toLocaleString()}
        </p>
      </div>
    </Link>
  );
};

export default ShoesCard;