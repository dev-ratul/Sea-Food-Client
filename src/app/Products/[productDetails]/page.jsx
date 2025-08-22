'use client'

import { use } from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'

export default function ProductDetails({ params }) {
  // unwrap params
  const { productDetails } = use(params)   
  const id = productDetails

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/products/${id}`)
        .then(res => {
          setProduct(res.data)
          setLoading(false)
        })
        .catch(err => {
          console.error(err)
          setLoading(false)
        })
    }
  }, [id])

  if (loading) return <p className="text-center mt-10 text-lg">Loading...</p>
  if (!product) return <p className="text-center mt-10 text-red-500">Product not found!</p>

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Card */}
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
        <img 
          src={product.image || "https://via.placeholder.com/400"} 
          alt={product.name} 
          className="w-full h-80 object-cover"
        />

        <div className="p-6">
          {/* Title & Price */}
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">{product.name}</h2>
            <span className="text-xl font-semibold text-green-600">${product.price}</span>
          </div>

          {/* Description */}
          <p className="mt-4 text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Extra Info */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-700">Details</h3>
            <ul className="list-disc list-inside mt-2 text-gray-600 space-y-1">
              <li>Category: {product.category || "Seafood"}</li>
              <li>Freshness: {product.freshness || "Fresh"}</li>
              <li>Available Stock: {product.stock || 0}</li>
            </ul>
          </div>

          {/* Action Button */}
          <div className="mt-6 flex justify-end">
            <button className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-md transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
