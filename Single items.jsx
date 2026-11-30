import React from 'react';
import Reviews from './Reviews';

export default function SingleItem({ product, goBack, addToCart }) {
  return (
    <div className="product-details">
      <button onClick={goBack} className="btn-back">go back</button>
      
      <div className="details-card">
        <img src={product.image} alt={product.name} />
        <div className="details-info">
          <h2>{product.name}</h2>
          <p className="price">PRICE: {product.price} EGP</p>
          <p><strong>Saler:</strong> {product.seller}</p>
          <p><strong>Details</strong> {product.description}</p>
          
          <button onClick={() => addToCart(product)} className="btn-add-cart">
            add to card
          </button>
        </div>
      </div>

      <Reviews productReviews={product.reviews} />
    </div>
  );
}
export default SingleItem;
