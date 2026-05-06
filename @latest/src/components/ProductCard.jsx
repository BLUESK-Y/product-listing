function ProductCard({ product }) {
  const handleAddToCart = () => {
    console.log(product.name);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="category">📦 {product.category}</p>
      <p className="price">₹{product.price}</p>
      <p className="rating">⭐ {product.rating}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;