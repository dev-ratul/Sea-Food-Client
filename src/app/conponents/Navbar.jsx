"use client";
import {  signIn } from "next-auth/react"
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold text-blue-600">
            Sea<span className="text-teal-500">Food</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
            <a href="#" className="hover:text-teal-500 transition">Home</a>
            <a href="#" className="hover:text-teal-500 transition">products</a>
            <a href="#" className="hover:text-teal-500 transition">Dashboard</a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={()=>signIn()}
              className="px-4 py-2 bg-teal-500 text-white rounded-full shadow hover:bg-teal-600 transition"
            >
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-4 pt-4 pb-2 space-y-2">
            <a href="#" className="block text-gray-700 hover:text-teal-500">Home</a>
            <a href="#" className="block text-gray-700 hover:text-teal-500">Menu</a>
            <a href="#" className="block text-gray-700 hover:text-teal-500">About</a>
            <a href="#" className="block text-gray-700 hover:text-teal-500">Contact</a>
            <a
              href="#"
              className="block mt-2 px-4 py-2 bg-teal-500 text-white rounded-full text-center hover:bg-teal-600 transition"
            >
              Order Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
