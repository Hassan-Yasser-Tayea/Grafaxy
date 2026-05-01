import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
const VitaminsCategory = () => {
  const [products, setProducts] = useState([]);
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/Products/category/5`);
        const data = await response.json();
        setProducts(data);
        console.log(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-10 max-w-[600px] mx-auto space-y-2">
        <h1 className="text-3xl font-bold lg:text-4xl">Our Supplements</h1>
        <p className="text-xs text-gray-400">Explore premium health and fitness supplements from Doctor Supplement</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 place-items-center">
        {products.map((product, index) => (
          <div key={product.productID} data-aos="fade-up" data-aos-delay={index * 200} className="group">
            <div className="relative">
              <img
                src={product.imageURL}
                alt={product.productName}
                className="h-[180px] w-[260px] object-cover rounded-md"
              />
              <div className="hidden group-hover:flex absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-full w-full justify-center items-center backdrop-blur-sm duration-200 rounded-md">
                <NavLink
                  to={`/product/${product.productID}`}
                  className="bg-primary text-white cursor-pointer hover:scale-105 duration-300 py-2 px-8 rounded-full z-10"
                >
                  View Details
                </NavLink>
              </div>
            </div>
            <div className="leading-7 text-center">
              <h2 className="font-semibold">{product.productName}</h2>
              <h2 className="font-bold">${product.price}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VitaminsCategory;
