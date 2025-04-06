import React from 'react';

const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">About Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            We are passionate about delivering exceptional products and experiences to our customers.
            Our journey began with a simple idea: to create something meaningful that adds value to people's lives.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Today, we continue to grow and innovate, always putting our customers first and striving
            for excellence in everything we do.
          </p>
        </div>
        <div className="rounded-lg overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
            alt="Team collaboration"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Quality</h3>
            <p className="text-gray-600">
              We never compromise on quality, ensuring that every product meets our high standards.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Innovation</h3>
            <p className="text-gray-600">
              We constantly explore new ideas and technologies to improve our offerings.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Integrity</h3>
            <p className="text-gray-600">
              We conduct our business with honesty, transparency, and ethical practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;