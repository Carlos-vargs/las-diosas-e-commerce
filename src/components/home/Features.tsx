import React from "react";

const features = [
  {
    icon: "flaticon-tape-measure",
    title: "Multi Fruits Flavour",
    description:
      "A thing added to something else in order to complete or enhance it.",
  },
  {
    icon: "flaticon-test",
    title: "Flower Formula",
    description:
      "A thing added to something else in order to complete or enhance it.",
  },
  {
    icon: "flaticon-weight",
    title: "Fishbone Diagram",
    description:
      "A thing added to something else in order to complete or enhance it.",
  },
  {
    icon: "flaticon-abs",
    title: "100% Fat Blasting",
    description:
      "A thing added to something else in order to complete or enhance it.",
  },
];

export default function Features() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-lg shadow-md"
            >
              <div className="text-green-500 text-4xl mb-4">
                <i className={feature.icon}></i>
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
