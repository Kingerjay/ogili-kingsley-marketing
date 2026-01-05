import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = ({ showAbout = false, showCert = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="/logo3.png"
            alt="Ogili Logo"
            className="h-15 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className="text-lg font-medium text-blue-500 hover:text-blue-700 hover:underline transition"
          >
            HOME
          </Link>

          {showAbout && (
            <a
              href="#about"
              className="text-lg font-medium text-blue-500 hover:text-blue-700 hover:underline transition"
            >
              ABOUT
            </a>
          )}

          <a
            href="#contact"
            className="text-lg font-medium text-blue-500 hover:text-blue-700 hover:underline transition"
          >
            CONTACT
          </a>

          {showCert && (
            <a
              href="#cert"
              className="text-lg font-medium text-blue-500 hover:text-blue-700 hover:underline transition"
            >
              CERTIFICATION
            </a>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-900 focus:outline-none"
          aria-label="Toggle navigation"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {menuOpen ? (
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
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden text-center bg-white shadow-md px-6 py-6 space-y-4">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block text-lg font-medium text-blue-500"
          >
            HOME
          </Link>

          {showAbout && (
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block text-lg font-medium text-blue-500"
            >
              ABOUT
            </a>
          )}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="block text-lg font-medium text-blue-500"
          >
            CONTACT
          </a>

          {showCert && (
            <a
              href="#cert"
              onClick={() => setMenuOpen(false)}
              className="block text-lg font-medium text-blue-500"
            >
              CERTIFICATION
            </a>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
