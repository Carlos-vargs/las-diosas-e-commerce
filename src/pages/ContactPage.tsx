import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Contact Us</h1>
      
      <div className="max-w-3xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Mail className="w-8 h-8 mx-auto mb-4 text-blue-600" />
          <h2 className="text-xl font-semibold mb-2">Email</h2>
          <p className="text-gray-600">support@example.com</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Phone className="w-8 h-8 mx-auto mb-4 text-blue-600" />
          <h2 className="text-xl font-semibold mb-2">Phone</h2>
          <p className="text-gray-600">+1 (555) 123-4567</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <MapPin className="w-8 h-8 mx-auto mb-4 text-blue-600" />
          <h2 className="text-xl font-semibold mb-2">Address</h2>
          <p className="text-gray-600">123 Business Street<br />City, State 12345</p>
        </div>
      </div>

      <form className="max-w-2xl mx-auto mt-12 bg-white p-8 rounded-lg shadow-md">
        <div className="grid gap-6 mb-6">
          <div>
            <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900">Name</label>
            <input
              type="text"
              id="name"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">Email</label>
            <input
              type="email"
              id="email"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="john@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-900">Message</label>
            <textarea
              id="message"
              rows={4}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              placeholder="Your message here..."
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 w-full"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactPage;