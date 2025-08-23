"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Loading from "../conponents/Loading";
import Link from "next/link";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://sea-food-server.vercel.app/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  if (!products) {
    return <Loading></Loading>;
  }

  return (
    <div className="max-w-4/5 mx-auto px-4 py-10 h-screen">
      <h1 className="text-4xl font-bold text-center text-teal-600 mb-10">
        Our Seafood Menu 🐟🍤
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
          >
            {/* Product Image */}
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-56 object-cover"
            />

            {/* Product Info */}
            <div className="p-5">
              <h2 className="text-2xl font-semibold text-gray-800">{p.name}</h2>
              <p className="text-gray-600 text-sm my-2">{p.description}</p>
              <p className="text-teal-600 font-bold text-lg mb-4">${p.price}</p>

              {/* Details Button */}
              <Link
                href={`Products/${p._id}`}
                className="w-full py-2 px-4 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition"
                
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
