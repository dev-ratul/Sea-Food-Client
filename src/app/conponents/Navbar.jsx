"use client";
import { signIn } from "next-auth/react";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-4/5 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold text-blue-600">
            <Link href={'/'}>Sea<span className="text-teal-500">Food</span></Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-gray-700 font-medium relative">
            <Link className="hover:text-teal-500 transition" href={"/"}>
              Home
            </Link>
            <Link className="hover:text-teal-500 transition" href={"/Products"}>
              Products
            </Link>

            {/* Dashboard Dropdown */}
            <div className="relative group">
              <button className="hover:text-teal-500 transition">
                Dashboard ▾
              </button>

              {/* dropdown */}
              <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md overflow-hidden opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200">
                <Link
                  href="/addProduct"
                  className="block px-4 py-2 text-gray-700 hover:bg-teal-100"
                >
                  Add Product
                </Link>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => signIn()}
              className="px-4 py-2 bg-teal-500 cursor-pointer text-white rounded-full shadow hover:bg-teal-600 transition"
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
            <a href="#" className="block text-gray-700 hover:text-teal-500">
              Home
            </a>
            <a href="#" className="block text-gray-700 hover:text-teal-500">
              Products
            </a>
            {/* Dashboard Dropdown */}
            <div className="relative group">
              <button className="hover:text-teal-500 transition">
                Dashboard ▾
              </button>

              {/* dropdown */}
              <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md overflow-hidden opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200">
                <Link
                  href="/dashboard/add-product"
                  className="block px-4 py-2 text-gray-700 hover:bg-teal-100"
                >
                  Add Product
                </Link>
              </div>
            </div>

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
