"use client";

import React, { useState } from "react";
import HeroCarousel from "./HeroCarousel";
import { MapPin, Phone, Mail, Menu, X } from "lucide-react";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center px-4 md:px-8 py-4 shadow-md bg-gray-50 fixed top-0 left-0 w-full z-50">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600 whitespace-nowrap">
          Dr. Scooter Official PH
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6">
          <a href="#home" className="hover:text-blue-500">
            Home
          </a>
          <a href="#about" className="hover:text-blue-500">
            About
          </a>
          <a href="/history" className="hover:text-blue-500">
            History
          </a>
          <a href="/contact" className="hover:text-blue-500">
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-blue-600 focus:outline-none"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-gray-50 shadow-md flex flex-col items-center py-4 space-y-4 md:hidden z-40">
            <a
              href="#home"
              className="hover:text-blue-500"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#about"
              className="hover:text-blue-500"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
            <a
              href="/history"
              className="hover:text-blue-500"
              onClick={() => setMenuOpen(false)}
            >
              History
            </a>
            <a
              href="/contact"
              className="hover:text-blue-500"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gray-100 mt-16">
        <HeroCarousel />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white text-center px-4">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">
            Repair • Restore • Rebuild
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 max-w-2xl">
            This is the Official Webpage of Dr. Scooter Official PH. <br />
            We offer expert services for <strong>VESPA</strong> and{" "}
            <strong>LAMBRETTA</strong>.
          </p>
          <button
            onClick={() =>
              window.open("https://www.messenger.com/t/107002034559072", "_blank")
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-base sm:text-lg transition duration-300"
          >
            Book Now
          </button>
        </div>
      </section>

      {/* TikTok Video Section */}
      <section id="tiktok" className="py-16 px-4 md:px-8 bg-white text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-blue-600">
          Watch and Follow Us on TikTok
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-base sm:text-lg">
          Check out our top viewed video from <strong>Dr. Scooter PH</strong>!
        </p>

        {/* Responsive TikTok Embed */}
        <div className="flex justify-center">
          <div className="w-full max-w-[400px] aspect-[9/16]">
            <iframe
              src="https://www.tiktok.com/embed/v2/7369484728480664837"
              width="100%"
              height="100%"
              allowFullScreen
              title="Dr Scooter TikTok"
              className="rounded-xl shadow-lg w-full h-full"
            ></iframe>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 md:px-8 bg-gray-50 text-center flex-1">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-blue-600">
          About Us
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed text-base sm:text-lg mb-8">
          This is the official website of <strong>Dr. Scooter PH</strong>. <br />
          We offer services for <strong>VESPA</strong> and{" "}
          <strong>LAMBRETTA</strong>.
        </p>

        {/* Contact Info Line */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-gray-700 text-sm sm:text-base">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            <span>Mamatid, Cabuyao, Laguna, Philippines</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-blue-600" />
            <span>0906 220 4220</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-600" />
            <span>thedrscooter@gmail.com</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-4 text-xs sm:text-sm">
        © {new Date().getFullYear()} Dr. Scooter PH. All rights reserved.
      </footer>
    </div>
  );
}
