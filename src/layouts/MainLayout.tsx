import { Outlet } from "react-router";
import { Navbar } from "../components/common/navbar/Navbar";
import { Footer } from "../components/common/footer/Footer.tsx";

export default function MainLayout() {
  return (
    <div className="main-layout">
      <Navbar />

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
