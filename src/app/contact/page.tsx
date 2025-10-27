"use client"; // <-- Add this at the very top

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="px-6 py-12 flex flex-col items-center bg-gray-50 flex-1">
        <h1 className="text-5xl font-bold gradient-text mb-6">Contact Us</h1>
        <p className="text-lg text-gray-700 mb-8 max-w-3xl text-center">
          Have questions or want to reach out? Fill the form below and we’ll get back to you soon.
        </p>

        {submitted ? (
          <p className="text-green-600 font-semibold">Thank you! Your message has been sent.</p>
        ) : (
          <form onSubmit={handleSubmit} className="w-full max-w-lg flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-linear-to-r from-purple-500 to-pink-500 text-white font-semibold hover:scale-105 transition transform shadow-md"
            >
              Send Message
            </button>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}
