
function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <a href="#" className="logo">Resin Art</a>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#products" className="cart">
        🛍 Cart ({cartCount})
      </a>
    </nav>
  );
}

export default Navbar;
