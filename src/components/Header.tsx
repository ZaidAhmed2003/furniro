import { Link } from "react-router-dom";
import { Logo } from "../assets/images";
import { FaHeart, FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  return (
    <header>
      <div className="container mx-auto flex max-w-7xl items-center justify-between py-6">
        <Link to="/">
          <img src={Logo} alt="Logo" />
        </Link>
        <nav>
          <ul className="flex items-center space-x-18">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link className="font-medium" to={link.path}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex space-x-8">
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
