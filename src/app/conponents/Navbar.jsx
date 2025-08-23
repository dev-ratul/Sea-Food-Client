"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session, status } = useSession();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold text-blue-600">
            <Link href={"/"}>
              Sea<span className="text-teal-500">Food</span>
            </Link>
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
            {session && (
              <div className="relative group">
                <button className="hover:text-teal-500 transition">
                  Dashboard ▾
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md overflow-hidden opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200">
                  <Link
                    href="/addProduct"
                    className="block px-4 py-2 text-gray-700 hover:bg-teal-100"
                  >
                    Add Product
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {status === "loading" ? null : session ? (
              <>
                <span className="text-gray-700 font-medium">
                  {session.user?.name || session.user?.email}
                </span>
                <button
                  onClick={() => signOut()}
                  className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => signIn()}
                  className="px-4 py-2 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition"
                >
                  Login
                </button>
                <Link
                  href="/auth/register"
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition"
                >
                  Register
                </Link>
              </>
            )}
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
            <Link href="/" className="block text-gray-700 hover:text-teal-500">
              Home
            </Link>
            <Link
              href="/Products"
              className="block text-gray-700 hover:text-teal-500"
            >
              Products
            </Link>

            {session && (
              <div className="relative group">
                <button className="hover:text-teal-500 transition">
                  Dashboard ▾
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md overflow-hidden opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200">
                  <Link
                    href="/addProduct"
                    className="block px-4 py-2 text-gray-700 hover:bg-teal-100"
                  >
                    Add Product
                  </Link>
                </div>
              </div>
            )}

            {status === "loading" ? null : session ? (
              <button
                onClick={() => signOut()}
                className="block w-full mt-2 px-4 py-2 bg-red-500 text-white rounded-full text-center hover:bg-red-600 transition"
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  onClick={() => signIn()}
                  className="block w-full mt-2 px-4 py-2 bg-teal-500 text-white rounded-full text-center hover:bg-teal-600 transition"
                >
                  Login
                </button>
                <Link
                  href="/auth/register"
                  className="block w-full mt-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-center hover:bg-gray-300 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
