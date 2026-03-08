import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import { Routes, Route } from "react-router-dom";
import { ROUTES } from "@/utils/routes";

import Home from "@/pages/Home";
import About from "@/pages/About";
import NotFound from "@/pages/NotFound";
import Features from "@/components/layout/Features/Features";
import Login from "@/pages/Login";
import Register from "@/components/auth/Register/Register";
import ProfilePage from "@/components/profile/Profile/ProfilePage";

import PrivateRoute from "@/components/auth/PrivateRoute/PrivateRoute";
import AdminRoute from "@/components/auth/AdminRoute/AdminRoute";
import AdminDashboard from "@/pages/AdminDashboard";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.FEATURES} element={<Features />} />
          <Route path={ROUTES.ABOUT} element={<About />} />

          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.REGISTER} element={<Register />} />

          {/* Private route */}
          <Route
            path={ROUTES.PROFILE}
            element={
              <PrivateRoute>
                <ProfilePage />
              </PrivateRoute>
            }
          />

          {/* Admin route */}
          <Route
            path={ROUTES.DASHBOARD}
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          <Route path={ROUTES.NOTFOUND} element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
