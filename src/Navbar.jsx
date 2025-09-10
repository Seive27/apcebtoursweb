import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center space-x-2">
            <img
              src="src/assets/apcebulogo.png"
              alt="AP Cebu Tours & Transport"
              className="h-25 w-auto object-contain"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:block">
            <div className="flex items-center space-x-1">
              <Link
                to="/"
                className="group relative px-4 py-2 font-medium text-sm transition-all duration-200"
                style={{ color: "#00355f" }}
              >
                Home
              </Link>
              <Link
                to="/tours"
                className="group relative px-4 py-2 font-medium text-sm transition-all duration-200"
                style={{ color: "#00355f" }}
              >
                Tours
              </Link>
              <Link
                to="/bookings"
                className="group relative px-4 py-2 font-medium text-sm transition-all duration-200"
                style={{ color: "#00355f" }}
              >
                Bookings
              </Link>
              <Link
                to="/contact"
                className="group relative px-4 py-2 font-medium text-sm transition-all duration-200"
                style={{ color: "#00355f" }}
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Login / Signup + CTA Button */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="font-medium text-sm transition-all duration-200 hover:underline"
                style={{ color: "#00355f" }}
              >
                Log In
              </Link>
              <Link 
                to="/signup"
                className="font-medium text-sm transition-all duration-200 hover:underline"
                style={{ color: "#00355f" }}
              >
                Sign Up
              </Link>
            </div>
            <button
              className="text-white px-6 py-2.5 rounded-lg font-medium text-sm shadow-sm transition-all duration-200"
              style={{ backgroundColor: "#eec218", color: "#00355f" }}  
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2.5 rounded-lg transition-all duration-200 hover:bg-gray-20"
              style={{ color: "#fff" }}
            >
              <svg
                className={`h-6 w-6 transform transition-transform duration-300 ${
                  isMenuOpen ? "rotate-90" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8h16M4 16h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-2">
          <Link
            to="/"
            className="block px-4 py-2 font-medium text-base"
            style={{ color: "#00355f" }}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/tours"
            className="block px-4 py-2 font-medium text-base"
            style={{ color: "#00355f" }}
            onClick={() => setIsMenuOpen(false)}
          >
            Tours
          </Link>
          <Link
            to="/bookings"
            className="block px-4 py-2 font-medium text-base"
            style={{ color: "#00355f" }}
            onClick={() => setIsMenuOpen(false)}
          >
            Bookings
          </Link>
          <Link
            to="/contact"
            className="block px-4 py-2 font-medium text-base"
            style={{ color: "#00355f" }}
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
          <hr className="my-2" />
          <Link
            to="/login"
            className="block px-4 py-2 font-medium text-base"
            style={{ color: "#00355f" }}
            onClick={() => setIsMenuOpen(false)}
          >
            Log In
          </Link>
          <Link
            to="/signup"
            className="block px-4 py-2 font-medium text-base"
            style={{ color: "#00355f" }}
            onClick={() => setIsMenuOpen(false)}
          >
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
