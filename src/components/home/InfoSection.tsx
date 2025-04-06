import React from 'react';
import { Award, Leaf, Truck } from 'lucide-react';

const features = [
  {
    icon: <Award className="w-12 h-12" />,
    title: 'Premium Quality',
    description: 'Only the highest quality ingredients in our supplements',
  },
  {
    icon: <Leaf className="w-12 h-12" />,
    title: 'Natural Ingredients',
    description: 'Pure and natural ingredients for better results',
  },
  {
    icon: <Truck className="w-12 h-12" />,
    title: 'Fast Delivery',
    description: 'Quick and reliable shipping worldwide',
  },
];

export default function InfoSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-lg shadow-sm"
            >
              <div className="text-blue-600 mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}