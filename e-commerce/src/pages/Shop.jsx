import React, { useState } from "react";
import products from "../productsContent";
import Button from "../components/Button";

const categories = ["Accessories", "Home", "Fashion", "Electronics"];

function Shop() {
  const [selectedCat, setSelectedCat] = useState([]);

  const handleCheckbox = (category) => {
    if (selectedCat.includes(category)) {
      setSelectedCat(selectedCat.filter((c) => c !== category));
    } else {
      setSelectedCat([...selectedCat, category]);
    }
  };

  const filteredProducts =
    selectedCat.length === 0
      ? products
      : products.filter((p) => selectedCat.includes(p.category));

  return (
    <main className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 p-6">

     

      <aside className="bg-gray-100 p-5 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">Filter</h3>

        <div className="flex flex-col gap-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="accent-blue-600"
                checked={selectedCat.includes(cat)}
                onChange={() => handleCheckbox(cat)}
              />
              {cat}
            </label>
          ))}
        </div>
      </aside>

      {/* Products */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Showing Results</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <p className="text-sm text-gray-500">{product.category}</p>
                <h3 className="font-semibold text-lg">{product.title}</h3>
                <p className="text-blue-600 font-bold">PKR {product.price}/-</p>

                <Button product={product} />
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}

export default Shop;

