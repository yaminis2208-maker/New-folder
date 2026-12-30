
function ProductCard({ name, price, image, category, onAddToCart }) {
  return (
    <div className="product-card">

      <img src={image} alt={name} />

      <div className="product-info">
        <p className="product-category">{category}</p>

        <h3>{name}</h3>

        <p className="product-price">₹{price}</p>

        <button onClick={onAddToCart}>
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;
