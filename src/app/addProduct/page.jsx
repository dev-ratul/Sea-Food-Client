// src/app/addProduct/page.tsx অথবা আপনার পছন্দের রুটে
'use client'

import { useState } from 'react';
import axios from 'axios';

export default function AddProductPage() {
    const [productName, setProductName] = useState('');
    const [productDescription, setProductDescription] = useState('');
    const [productPrice, setProductPrice] = useState('');
    const [productImage, setProductImage] = useState('');
    const [productCategory, setProductCategory] = useState('');
    
    

const handleSubmit = async (e) => {
    e.preventDefault();

    const newProduct = {
        name: productName,
        description: productDescription,
        price: parseFloat(productPrice),
        category: productCategory,
        image: productImage
    };

    try {
        const res = await axios.post('https://sea-food-server.vercel.app/addProduct', newProduct);
        console.log('Product added successfully:', res.data);

        // ফর্ম রিসেট
        setProductName('');
        setProductDescription('');
        setProductPrice('');
        setProductImage('');
        setProductCategory('');

        alert('Product added successfully!'); // Success message
    } catch (error) {
        console.error('Error adding product:', error);
        alert('Failed to add product.');
    }
};


    return (
        <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    Add a New Product
                </h1>
                <p className="text-center text-gray-600 mb-8">
                    Please fill out the form below to add a new product to your inventory.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="productName" className="block text-sm font-medium text-gray-700">
                            Product Name
                        </label>
                        <input
                            type="text"
                            id="productName"
                            value={productName}
                            onChange={(e) => setProductName(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="productDescription" className="block text-sm font-medium text-gray-700">
                            Description
                        </label>
                        <textarea
                            id="productDescription"
                            value={productDescription}
                            onChange={(e) => setProductDescription(e.target.value)}
                            rows={4}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="productPrice" className="block text-sm font-medium text-gray-700">
                            Price
                        </label>
                        <input
                            type="number"
                            id="productPrice"
                            value={productPrice}
                            onChange={(e) => setProductPrice(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            step="0.01"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="productCategory" className="block text-sm font-medium text-gray-700">
                            Category
                        </label>
                        <select
                            id="productCategory"
                            value={productCategory}
                            onChange={(e) => setProductCategory(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            required
                        >
                            <option value="" disabled>Select a category</option>
                            <option value="Fish">Fish</option>
                            <option value="Shellfish">Shellfish</option>
                            <option value="Cephalopods">Cephalopods</option>
                            <option value="Processed">Processed</option>
                            <option value="Special">Special</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="productImage" className="block text-sm font-medium text-gray-700">
                            Image URL
                        </label>
                        <input
                            type="url"
                            id="productImage"
                            value={productImage}
                            onChange={(e) => setProductImage(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Add Product
                    </button>
                </form>
            </div>
        </div>
    );
}