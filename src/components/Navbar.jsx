import { Link } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaBoxOpen, FaEnvelope } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-wide">MySiteWeb</div>
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="flex items-center gap-1 hover:text-yellow-400 transition-colors duration-300">
            <FaHome /> Home
          </Link>
          <Link to="/about" className="flex items-center gap-1 hover:text-yellow-400 transition-colors duration-300">
            <FaInfoCircle /> About
          </Link>
          <Link to="/products" className="flex items-center gap-1 hover:text-yellow-400 transition-colors duration-300">
            <FaBoxOpen /> Products
          </Link>
          <Link to="/contact" className="flex items-center gap-1 hover:text-yellow-400 transition-colors duration-300">
            <FaEnvelope /> Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
// End of file src/components/Navbar.jsx