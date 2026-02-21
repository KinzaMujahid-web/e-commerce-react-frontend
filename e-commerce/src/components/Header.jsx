import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingCart, User } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);


  return (
    <header className="w-full shadow-md bg-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-blue-900">
          Amista
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:text-blue-900">Home</Link>
          <Link to="/product" className="hover:text-blue-900">Shop</Link>
          <Link to="/admin" className="hover:text-blue-900">Admin</Link>
        </nav>

        <div className="hidden md:flex gap-4 text-blue-900">
          <Link to="/login"><User size={22} /></Link>
          <Link to="/cart"><ShoppingCart size={22} /></Link>
        </div>


        <button
          className="md:hidden text-blue-900"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 bg-white">
          <Link to="/" className="block py-2">Home</Link>
          <Link to="/product" className="block py-2">Shop</Link>
          <Link to="/admin" className="block py-2">Admin</Link>
          <Link to="/login" className="block py-2">Login</Link>
          <Link to="/cart" className="block py-2">Cart</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
