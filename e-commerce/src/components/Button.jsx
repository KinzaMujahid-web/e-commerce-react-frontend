import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

const Button = ({ product }) => {

  const { addToCart } = useContext(CartContext);

  return (
    <button
      onClick={() => {
        addToCart(product);
        alert("Added to Cart ✅");
      }}
      className="mt-3 w-full bg-[#000080] text-white py-2 rounded hover:bg-black "
    >
      Add to Cart
    </button>
  );
};

export default Button;
