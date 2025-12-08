import { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../assets/images";
import {
  FaHeart,
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Desktop / Mobile Container */}
      <div className="container mx-auto flex max-w-7xl items-center justify-between px-6 py-7.5">
        {/* Logo */}
        <Link to="/">
          <img src={Logo} alt="Logo" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex items-center space-x-10">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  className="hover:text-primary font-medium transition"
                  to={link.path}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Icons */}
        <div className="hidden items-center space-x-6 text-lg md:flex">
          <FaUser className="cursor-pointer" />
          <FaSearch className="cursor-pointer" />
          <FaHeart className="cursor-pointer" />
          <FaShoppingCart className="cursor-pointer" />
        </div>

        {/* Mobile Hamburger */}
        <button
          className="block text-2xl md:hidden"
          onClick={() => setOpen(true)}
        >
          <FaBars />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 transform bg-white shadow-lg transition-transform duration-300 md:hidden ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close button */}
        <div className="flex items-center justify-between border-b p-4">
          <img src={Logo} alt="Logo" className="w-28" />
          <button onClick={() => setOpen(false)} className="text-2xl">
            <FaTimes />
          </button>
        </div>

        {/* Links */}
        <ul className="flex flex-col space-y-6 px-6 py-8 text-lg">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className="hover:text-primary block font-medium transition"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div className="mt-6 flex items-center space-x-6 px-6 text-2xl">
          <FaUser />
          <FaSearch />
          <FaHeart />
          <FaShoppingCart />
        </div>
      </div>
    </header>
  );
};

export default Header;
