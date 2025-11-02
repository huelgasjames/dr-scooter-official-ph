"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="Dr. Scooter Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="text-xl font-bold text-blue-700">
            Dr. Scooter PH
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6 text-gray-700 font-medium">
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link href="/History" className="hover:text-blue-600 transition">
            History
          </Link>
          <Link href="/order" className="hover:text-blue-600 transition">
            Order
          </Link>
          <a
            href="https://www.facebook.com/DrScooterOfficialPH"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition"
          >
            Facebook
          </a>
        </div>
      </div>
    </nav>
  );
}
