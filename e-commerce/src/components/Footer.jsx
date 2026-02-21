import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#000080] text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10">

       
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">

          <div>
            <Link to="/" className="text-xl font-bold">
              Amista
            </Link>

            <p className="text-gray-400 text-sm mt-4">
              Leading destination for premium products. Delivering quality and
              value to your doorstep since 2024.
            </p>
          </div>

          
          <div>
            <h6 className="font-semibold mb-4">Shop</h6>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <Link to="/product" className="hover:text-white">All Products</Link>
              <Link to="/product" className="hover:text-white">New Arrivals</Link>
              <Link to="/product" className="hover:text-white">Categories</Link>
              <Link to="/product" className="hover:text-white">Special Offers</Link>
            </div>
          </div>

          
          <div>
            <h6 className="font-semibold mb-4">Support</h6>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <Link to="/contact" className="hover:text-white">Contact Us</Link>
              <Link to="/shipping" className="hover:text-white">Shipping Info</Link>
              <Link to="/returns" className="hover:text-white">Returns & Exchanges</Link>
              <Link to="/faq" className="hover:text-white">FAQs</Link>
            </div>
          </div>

          
          <div>
            <h6 className="font-semibold mb-4">Newsletter</h6>
            <p className="text-gray-400 text-sm mb-3">
              Subscribe to get special offers and once-in-a-lifetime deals.
            </p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="w-full px-3 py-2 rounded-md text-gray-800 bg-white outline-none"/>
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-sm">
                Join
              </button>
            </div>
          </div>

        </div>

      
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
          © 2026 Amista. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
