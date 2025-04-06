import React from 'react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative bg-gray-900 text-white py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold mb-6 font-['Oswald']">
            Premium Supplements for Your Best Performance
          </h1>
          <p className="text-xl mb-8">
            Enhance your workout results with our scientifically formulated supplements
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}