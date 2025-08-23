"use client"
import { useSession } from "next-auth/react";
import React from "react";

export default function Hero() {
  const session= useSession()
  return (
    <div className="relative h-screen w-full">
      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover"
        src="https://i.ibb.co.com/JFgcSMs8/top-view-mix-fresh-seafood-table.jpg"
        alt="Seafood Background"
      />

      {/* Overlay (optional) */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Fresh & Delicious Seafood</h1>
        <p className="text-lg md:text-2xl mb-6">
          Taste the ocean's finest, delivered to your plate.
        </p>
        <button className="px-6 py-3 cursor-pointer bg-teal-500 rounded-full shadow hover:bg-teal-600 transition">
          Order Now
        </button>
      </div>
      <p>{JSON.stringify(session)}</p>
    </div>
  );
}
