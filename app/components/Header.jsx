"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes, FaUserPlus, FaSignInAlt } from "react-icons/fa";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b border-gray-100 shadow-md rounded-b-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}

          <Link
            href="/"
            className="text-2xl md:text-3xl font-black text-red-600 tracking-tight hover:text-red-700 transition-colors duration-200"
          >
            ST PIZZA<span className="text-orange-500">.</span>
          </Link>
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: "/", label: "Home" },
              { href: "/menu", label: "Menu" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-lg text-gray-600 font-medium hover:text-red-600 hover:bg-red-50 transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
            
            {/* Register Button */}
            <Link
              href="/register"
              className="ml-2 px-5 py-2.5 rounded-full border-2 border-red-600 text-red-600 font-semibold hover:bg-red-600 hover:text-white transition-all duration-200 active:scale-95"
            >
              <span className="flex items-center gap-2">
                <FaUserPlus className="w-4 h-4" />
                Register
              </span>
            </Link>
            
            {/* Login Button */}
            <Link
              href="/login"
              className="ml-2 px-5 py-2.5 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/25 transition-all duration-200 active:scale-95"
            >
              <span className="flex items-center gap-2">
                <FaSignInAlt className="w-4 h-4" />
                Login
              </span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <FaTimes className="w-6 h-6" />
            ) : (
              <FaBars className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-4 pb-4 space-y-1 bg-white border-t border-gray-50">
          {[
            { href: "/", label: "Home" },
            { href: "/menu", label: "Menu" },
            { href: "/about", label: "About" },
            { href: "/contact", label: "Contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 rounded-lg text-gray-600 font-medium hover:text-red-600 hover:bg-red-50 transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
          
          {/* Mobile Register */}
          <Link
            href="/register"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 mt-2 rounded-lg border-2 border-red-600 text-red-600 font-semibold hover:bg-red-600 hover:text-white transition-all duration-200"
          >
            <FaUserPlus className="w-4 h-4" />
            Register
          </Link>
          
          {/* Mobile Login */}
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 mt-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-all duration-200 active:scale-95"
          >
            <FaSignInAlt className="w-4 h-4" />
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}