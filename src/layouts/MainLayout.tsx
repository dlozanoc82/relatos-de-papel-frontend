import { Outlet } from "react-router";
import { Navbar } from "../components/common/navbar/Navbar";
import { Footer } from "../components/common/footer/Footer";
import { CartDrawer } from "../components/cart/CartDrawer";

const MainLayout = () => (
  <>
    <div className="main-layout">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
    <CartDrawer />
  </>
);

export default MainLayout;
