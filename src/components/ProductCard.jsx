import React from "react";

const ProductCard = ({ name, price, isAvailable }) => {
  const formatPrice = (num) => {
    return `Rp. ${num.toLocaleString("id-ID")}`;
  };

  return (
    <>
      <div className="product-card">
        <h3>{name}</h3>
        {isAvailable ? (
          <p className="price">{formatPrice(price)}</p>
        ) : (
          <p className="out-of-stock">Stok Habis</p>
        )}
      </div>
    </>
  );
};

export default ProductCard;
