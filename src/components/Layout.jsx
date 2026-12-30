
import Navbar from "./Navbar";
import Footer from "./footer";

function Layout({ children, cartCount }) {
  return (
    <>
      <Navbar cartCount={cartCount} />

      <main>
        {children}
      </main>

      <Footer />
    </>
  );
}

export default Layout;
