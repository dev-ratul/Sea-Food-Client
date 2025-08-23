"use client"
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loading from './Loading';

export default function HomeProoductsSec() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://sea-food-server.vercel.app/home-products");
        setProducts(res.data);
        console.log(res.data)
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  if(!products){
    return <Loading></Loading>
  }

  return (
    <div className="py-10  bg-gray-50">
      <h2 className="text-3xl font-bold text-center text-teal-600 mb-8">
        Our Fresh Sea Foods
      </h2>

      {/* Card Grid */}
      <div className="grid max-w-4/5 pb-10 mx-auto grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 md:px-12">
        {products.map((product) => (
          <div 
            key={product._id} 
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden"
          >
            {/* Image */}
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {product.name}
              </h3>
              <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                {product.description}
              </p>

              {/* Price & Button */}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-teal-600 font-bold text-lg">
                  ${product.price}
                </span>
                <button className="bg-teal-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-teal-600 transition">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
