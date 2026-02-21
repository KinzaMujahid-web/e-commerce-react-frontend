import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const { cart, removeItem, updateQty, subtotal } =
    useContext(CartContext);

  return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-3xl text-center text-[#000080] mb-6 font-bold">
        Amista Cart
      </h1>

      <table className="w-full bg-white shadow rounded-xl overflow-hidden">
        <thead className="bg-[#000080] text-white">
          <tr>
            <th className="p-3 text-left">Product</th>
            <th className="p-3 text-left">Details</th>
            <th className="p-3 text-center">Price</th>
            <th className="p-3 text-center">Qty</th>
            <th className="p-3 text-center">Total</th>
          </tr>
        </thead>

        <tbody>
          {cart.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center p-6">
                Cart is empty
              </td>
            </tr>
          )}

          {cart.map((item) => (
            <tr key={item.id} className="border-b">

              <td className="p-3">
                <img src={item.image} alt="" className="w-20 rounded" />
              </td>

              <td className="p-3">
                <h3>{item.title}</h3>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-gray-500 hover:text-[#000080]"
                >
                  Remove
                </button>
              </td>

              <td className="text-center">PKR {item.price}</td>

              <td className="text-center">
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) =>
                    updateQty(item.id, e.target.value)
                  }
                  className="w-16 border rounded text-center"
                />
              </td>

              <td className="text-center font-semibold">
                PKR {item.price * item.qty}
              </td>

            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end mt-6">
        <div className="bg-white shadow rounded-xl p-6 w-72">
          <div className="flex justify-between font-bold text-lg">
            <span>Subtotal</span>
            <span>PKR {subtotal}</span>
          </div>

          <button className="w-full mt-4 bg-[#000080] text-white py-2 rounded hover:bg-black">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
