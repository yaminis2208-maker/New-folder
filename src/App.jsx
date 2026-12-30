
import "./App.css";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import Home from "./pages/Home";

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
      <Navbar cartCount={cartCount} />

      <div className="hero-image">
        <img src="/hero.png" alt="Resin Art" />
      </div>

      <Home
        cartCount={cartCount}
        setCartCount={setCartCount}
      />

      <Footer />
    </>
  );
}

export default App;
