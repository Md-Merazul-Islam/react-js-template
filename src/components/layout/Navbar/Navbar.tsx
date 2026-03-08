import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NavButton } from "../../ui/NavButton";
import vector from "@/assets/vector/Vector.png";
import vector2 from "@/assets/vector/Vector-2.png";
import startIcon from "@/assets/vector/start-icon.png";
import numberlogo from "@/assets/Logo/numberlogo.png";
import logo from "@/assets/Logo/Logo.png";
import { useAuth } from "@/providers/AuthContext";
import { ROUTES } from "@/utils/routes";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navLinks = [
    { name: "About", icon: vector, href: "#" },
    { name: "Math", icon: vector2, href: "#" },
  ];

  return (
    <nav className="bg-background border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        {/* Logo + Desktop NavButtons */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex-shrink-0">
            <img className="w-40" src={logo} alt="Logo" />
          </Link>

          <div className="hidden md:flex gap-4">
            {navLinks.map((link) => (
              <NavButton
                key={link.name}
                variant="greenOutline"
                endIcon={
                  <img src={link.icon} alt="Vector" className="w-5 h-5" />
                }
              >
                {link.name}
              </NavButton>
            ))}
          </div>
        </div>

        {/* Right side: number logo + trial button (desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/">
            <img src={numberlogo} alt="number-logo" className="w-40" />
          </Link>

          {/* login and logout handle here */}
          {!isAuthenticated ? (
            <NavButton
              variant="greenFullLine"
              startIcon={
                <img src={startIcon} alt="Start" className="w-5 h-5" />
              }
            >
              <Link to="/login">Login</Link>
            </NavButton>
          ) : (
            <div className="relative">
              {/* Profile Icon */}
              <button
                onClick={() => setIsProfileOpen((prev) => !prev)}
                className="w-10 h-10 rounded-full overflow-hidden border border-gray-300 cursor-pointer"
              >
                <img
                  src="https://ui-avatars.com/api/?name=User&background=22c55e&color=fff"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Dropdown */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-lg overflow-hidden">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    Profile
                  </Link>

                  <Link
                    to={ROUTES.DASHBOARD}
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={() => {
                      logout();
                      setIsProfileOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 py-4 bg-background space-y-3 border-t border-gray-200">
          {navLinks.map((link) => (
            <NavButton
              key={link.name}
              variant="greenOutline"
              endIcon={<img src={link.icon} alt="Vector" className="w-5 h-5" />}
              className="w-full justify-between"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </NavButton>
          ))}

          {!isAuthenticated ? (
            <NavButton
              variant="greenFullLine"
              className="w-full"
              onClick={() => setIsOpen(false)}
            >
              <Link to="/login">Login</Link>
            </NavButton>
          ) : (
            <>
              <NavButton
                variant="greenOutline"
                className="w-full"
                onClick={() => setIsOpen(false)}
              >
                <Link to="/dashboard">Dashboard</Link>
              </NavButton>

              <NavButton
                variant="greenFullLine"
                className="w-full"
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
              >
                Logout
              </NavButton>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
