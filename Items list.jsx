import React from 'react';

export default function ItemsList({ products, onSelectProduct }) {
  return (
    <div className="products-grid">
      {products.length === 0 ? (
        <p>NOT AVALIABLE.</p>
      ) : (
        products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">{product.price} EGP</p>
            <button onClick={() => onSelectProduct(product)} className="btn-details">
              show details
            </button>
          </div>
        ))
      )}
    </div>
  );
}
export default ItemsList;
