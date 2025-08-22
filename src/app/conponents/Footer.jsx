import React from "react";

export default function Footer() {
  return (
    <footer className="bg-teal-500 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10 md:flex md:justify-between md:items-start">
        
        {/* About Section */}
        <div className="mb-6 md:mb-0">
          <h2 className="text-2xl font-bold mb-2">SeaFood</h2>
          <p className="text-gray-100 max-w-xs">
            Fresh & delicious seafood delivered right to your plate. Taste the ocean's finest with us!
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-6 md:mb-0">
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul>
            <li><a href="#" className="hover:text-gray-200 transition">Home</a></li>
            <li><a href="#" className="hover:text-gray-200 transition">Menu</a></li>
            <li><a href="#" className="hover:text-gray-200 transition">About</a></li>
            <li><a href="#" className="hover:text-gray-200 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <p>Email: info@seafood.com</p>
          <p>Phone: +880 1234 567890</p>
          <p>Address: Dhaka, Bangladesh</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-teal-600 text-center py-4 mt-6 text-gray-100 text-sm">
        &copy; {new Date().getFullYear()} SeaFood. All rights reserved.
      </div>
    </footer>
  );
}
