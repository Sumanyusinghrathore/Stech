"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-700">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3">
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-10"
            alt="Logo"
          />
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-lg md:hidden hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
        >
          <svg
            className="w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex md:flex-row font-medium space-x-8">
          <li>
            <Link
              href="/"
              className="py-2 px-3 text-blue-700 dark:text-blue-500"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/services"
              className="py-2 px-3 hover:text-blue-700 dark:hover:text-blue-500"
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/pricing"
              className="py-2 px-3 hover:text-blue-700 dark:hover:text-blue-500"
            >
              Technologies
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="py-2 px-3 hover:text-blue-700 dark:hover:text-blue-500"
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>

      {/* Mobile Sidebar */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setIsMenuOpen(false)}
          ></div>
          {/* Sidebar */}
          <div className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 shadow-lg transform transition-transform duration-300 ease-in-out translate-x-0">
            {/* Top Menu Header with Logo */}
            <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <img
                  src="https://flowbite.com/docs/images/logo.svg" // Replace with your logo path or URL
                  alt="Logo"
                  className="h-10 w-auto"
                />
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:text-white dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Menu Links */}
            <ul className="flex flex-col font-medium p-4 space-y-2">
              <li>
                <Link
                  href="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/technologies"
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                >
                  Technologies
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
}
