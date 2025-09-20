"use client";

import React from "react";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">Dream Resorts</h1>
          <nav className="space-x-4 text-gray-600">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#facilities" className="hover:text-blue-600">Facilities</a>
            <a href="#features" className="hover:text-blue-600">Features</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Home */}
      <section id="home" className="h-[50vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-bold text-blue-700">Welcome to Dream Resorts</h2>
        <p className="mt-3 text-gray-700 max-w-xl">
          Explore the world’s most luxurious resorts in Dubai, Paris, and Turkey with comfort and style.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="max-w-5xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-bold text-center text-blue-600 mb-6">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white p-5 rounded-xl shadow">
            <h4 className="font-semibold">Room Booking</h4>
            <p className="text-sm text-gray-600">Luxury rooms with world-class facilities.</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow">
            <h4 className="font-semibold">Food & Dining</h4>
            <p className="text-sm text-gray-600">International cuisines served fresh.</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow">
            <h4 className="font-semibold">Travel Packages</h4>
            <p className="text-sm text-gray-600">Affordable travel and holiday packages.</p>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="max-w-5xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-bold text-center text-blue-600 mb-6">Facilities</h3>
        <ul className="grid md:grid-cols-3 gap-6 text-center">
          <li className="bg-white p-5 rounded-xl shadow">Swimming Pools</li>
          <li className="bg-white p-5 rounded-xl shadow">Spa & Wellness</li>
          <li className="bg-white p-5 rounded-xl shadow">24/7 Customer Support</li>
        </ul>
      </section>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-bold text-center text-blue-600 mb-6">Key Features</h3>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white p-5 rounded-xl shadow">
            <h4 className="font-semibold">Beach View Villas</h4>
            <p className="text-sm text-gray-600">Enjoy breathtaking views of the ocean.</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow">
            <h4 className="font-semibold">Luxury Spa</h4>
            <p className="text-sm text-gray-600">World-class relaxation and wellness centers.</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow">
            <h4 className="font-semibold">Adventure Tours</h4>
            <p className="text-sm text-gray-600">Exciting activities for thrill-seekers.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-3xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-bold text-center text-blue-600 mb-6">Contact Us</h3>
        <p className="text-center text-gray-700 mb-4">
          📧 contact@dreamresorts.com | 📞 +92 300 1234567
        </p>
        <form className="bg-white p-6 rounded-xl shadow space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border px-4 py-2 rounded" />
          <input type="email" placeholder="Your Email" className="w-full border px-4 py-2 rounded" />
          <textarea placeholder="Your Message" className="w-full border px-4 py-2 rounded h-24"></textarea>
          <button className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Send
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-white py-4 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Dream Resorts. All Rights Reserved.
      </footer>

      {/* Floating Icons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <a href="#contact" className="bg-blue-600 text-white p-3 rounded-full shadow hover:bg-blue-700">✉</a>
        <a href="tel:+923001234567" className="bg-green-500 text-white p-3 rounded-full shadow hover:bg-green-600">☎</a>
      </div>
    </div>
  );
}
