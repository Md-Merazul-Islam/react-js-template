import { Outlet } from "react-router-dom";
import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-4">
        <Outlet /> {/* Nested routes render here */}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
