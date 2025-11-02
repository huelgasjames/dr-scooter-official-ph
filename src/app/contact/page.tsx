"use client";

import React from "react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full">
        <Image
          src="/images/hero-scooter.png"
          alt="Dr. Scooter contact background"
          fill
          priority
          className="object-cover brightness-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-3 drop-shadow-lg">
            Contact Dr. Scooter PH
          </h1>
          <p className="max-w-2xl text-lg drop-shadow-md">
            Have questions or want to book a service? Let’s connect!
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-10 mt-10 mb-16">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Get in Touch
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed mb-8 text-center">
          Stay updated and message us directly through our official Facebook page 👇
        </p>

        {/* ✅ Facebook Page Embed */}
        <div className="flex justify-center">
          <iframe
            src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FDrScooterPHOfficial&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
            width="500"
            height="600"
            style={{ border: "none", overflow: "hidden" }}
            scrolling="no"
            frameBorder="0"
            allowFullScreen={true}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          ></iframe>
        </div>

        {/* Messenger Shortcut */}
        <div className="text-center mt-10">
          <a
            href="https://www.messenger.com/t/107002034559072"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition duration-300"
          >
            💬 Message Us on Messenger
          </a>
        </div>

        {/* Back Button */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg text-base font-medium transition duration-300"
          >
            ← Back to Home
          </a>
        </div>
      </section>
    </main>
  );
}
