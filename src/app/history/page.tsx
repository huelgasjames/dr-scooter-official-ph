"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full">
        <Image
          src="/images/about-bg.jpg"
          alt="Dr. Scooter background"
          fill
          priority
          className="object-cover brightness-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-3 drop-shadow-lg">Our Story</h1>
          <p className="max-w-2xl text-lg drop-shadow-md">
            From vintage builds to modern electric mobility — this is the
            journey of Dr. Scooter PH.
          </p>
        </div>
      </section>

      {/* History Content */}
      <section className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-10 mt-10 mb-16">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          The Story of Dr. Scooter PH
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          <strong>Dr. Scooter PH</strong> is your trusted partner in modern
          electric mobility. We provide high-quality scooters designed for{" "}
          <span className="font-semibold">safety, durability, and style</span>.
          Our mission is to help Filipinos move smarter, cleaner, and faster —
          one ride at a time.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          What started as a{" "}
          <span className="font-semibold">passion for motorcycles</span> has
          grown into a full-blown movement for sustainable and stylish
          commuting. As a long-time scooter enthusiast, Dr. Scooter brings a
          deep understanding of performance and craftsmanship to every product
          we offer.
        </p>

        <h3 className="text-2xl font-semibold text-blue-600 mt-10 mb-3">
          Our Humble Beginnings
        </h3>

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          Back in the 1990s, Dr. Scooter began building and modifying{" "}
          <span className="font-semibold">classic Honda Dio 2-Stroke scooters</span>,
          mastering every detail of their engines and designs. In the early
          2000s, he expanded his expertise into{" "}
          <span className="font-semibold">4-Stroke technology</span>, constantly
          pushing the limits of what scooters could achieve.
        </p>

        <h3 className="text-2xl font-semibold text-blue-600 mt-10 mb-3">
          The Evolution
        </h3>

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          Over the years, his dedication to the craft grew into a trusted brand.
          Today, <strong>Dr. Scooter PH</strong> is known for restoring,
          rebuilding, and repairing{" "}
          <span className="font-semibold">Vespas and other scooters</span>,
          combining traditional craftsmanship with modern technology.
        </p>

        <h3 className="text-2xl font-semibold text-blue-600 mt-10 mb-3">
          Our Mission
        </h3>

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          We aim to lead the Philippine scooter community by promoting{" "}
          <span className="font-semibold">quality, innovation, and community</span>.
          Whether you're a first-time rider or a lifelong enthusiast, Dr.
          Scooter PH welcomes you to join our growing family of smart and
          passionate riders.
        </p>

        <div className="text-center mt-12 flex flex-col items-center gap-4">
          <a
            href="https://www.messenger.com/t/107002034559072"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition duration-300"
          >
            Connect with Us on Messenger
          </a>

          {/* ✅ Back Button */}
          <Link
            href="/"
            className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-3 rounded-lg text-lg font-medium transition duration-300"
          >
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
