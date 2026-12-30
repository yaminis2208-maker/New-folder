
import ProductCard from "../components/productcard";

const products = [
  { id: 1, name: "Resin Earrings", price: 399, category: "Jewellery", image: "/images/earrings.jpg" },
  { id: 2, name: "Resin Necklace", price: 599, category: "Jewellery", image: "/images/necklace.jpg" },
  { id: 3, name: "Resin Keychain", price: 199, category: "Accessories", image: "/images/keychain.jpg" },
  { id: 4, name: "Resin Coaster Set", price: 799, category: "Home Decor", image: "/images/coaster.jpg" },
  { id: 5, name: "Resin Bookmark", price: 249, category: "Accessories", image: "/images/bookmark.jpg" },
  { id: 6, name: "Resin photo frame", price: 999, category: "Home Decor", image: "/images/photo-frame.jpg" }
];

function Home({ cartCount, setCartCount }) {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-text">
          <p className="tagline">HANDMADE WITH LOVE</p>
          <h1>Beautiful Art,<br /><span>Made With Resin</span></h1>
          <p>Discover unique handmade resin jewellery, accessories and beautiful gifts.</p>
          <a href="#products" className="shop-button">Explore Collection</a>
        </div>

        <div className="hero-photo">
          <img src="/images/earrings.jpg" alt="Resin jewellery" />
        </div>
      </section>

      <section className="categories">
        <h2>Explore Our Categories</h2>
        <div className="category-list">
          <a href="#products">💎 Jewellery</a>
          <a href="#products">🎀 Accessories</a>
          <a href="#products">🏡 Home Decor</a>
        </div>
      </section>

      <section className="products-section" id="products">
        <p className="tagline">OUR HANDMADE COLLECTION</p>
        <h2>Our Beautiful Products</h2>
        <p className="section-description">Special creations made with love just for you.</p>

        <p className="cart-count">🛒 Cart Items: {cartCount}</p>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              category={product.category}
              onAddToCart={() =>
                setCartCount((previousCount) => previousCount + 1)
              }
            />
          ))}
        </div>
      </section>

      <section className="gift-section">
        <p className="tagline">SPECIAL MOMENTS DESERVE SPECIAL GIFTS</p>
        <h2>Gifts Made With Love</h2>
        <p>Surprise your loved ones with unique handmade resin creations.</p>
        <a href="#products" className="shop-button">Shop Now</a>
      </section>

    </div>
  );
}

export default Home;
