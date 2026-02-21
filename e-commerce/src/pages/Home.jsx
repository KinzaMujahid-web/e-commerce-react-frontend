import React from "react";
import { Link } from "react-router-dom";
import products from "../productsContent";   
import Button from "../components/Button";

const Home = () => {
  return (
    <div>

     
      <div className="relative w-full ">
        <img
          src="/src/assets/hero-image.jpg"
          alt=""
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-20 text-white max-w-2xl">
          <h5 className="text-lg mb-2">New Collection 2026</h5>

          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4">
            Better Living Through Design.
          </h1>

          <p className="mb-4 text-sm md:text-base">
            Explore our curated selection of premium electronics and minimalist
            home essentials. Crafted for those who appreciate the finer details.
          </p>

          <Link
            to="/shop"
            className="bg-white text-blue-900 px-4 py-2 rounded w-fit hover:bg-blue-900 hover:text-white transition"
          >
            Shop Now
          </Link>
        </div>
      </div>



      <section className="px-6 md:px-20 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-900">
            Popular Categories
          </h2>
          <Link to="/product" className="text-blue-900 hover:underline">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "Electronics", img: "/src/assets/electronic-cover.jpg" },
            { name: "Fashion", img: "/src/assets/fashion-cover.jpg" },
            { name: "Home", img: "/src/assets/home-cover.jpg" },
            { name: "Accessories", img: "/src/assets/accessories-cover.jpg" },
          ].map((categ, i) => (
            <Link
              key={i}
              to={`/shop?category=${categ.name}`}
              className="text-center"
            >
              <img
                src={categ.img}
                alt={categ.name}
                className="w-full h-80  object-cover rounded-xl hover:scale-105 transition"
              />
              <h3 className="mt-2 text-blue-900 font-semibold">{categ.name}</h3>
            </Link>
          ))}
        </div>
      </section>

   


      <section className="px-6 md:px-20 pb-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-900">
            Featured Products
          </h2>
          <Link to="/product" className="text-blue-900 hover:underline">
            View All
          </Link>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {products.slice(0, 4).map((product) => (
            <div
              key={product.id}
              className="bg-white shadow rounded-xl p-3 hover:-translate-y-1 transition"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-cover rounded"
              />

              <div className="mt-3">
                <h6 className="text-xs text-gray-500">
                  {product.category}
                </h6>

                <h2 className="text-sm font-semibold text-blue-900">
                  {product.title}
                </h2>

                <h3 className="font-bold">
                  PKR {product.price}
                </h3>

                 <Button product={product} />
              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
};

export default Home;

