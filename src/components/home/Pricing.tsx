import React from "react";

const pricingPlans = [
  {
    title: "1 Bottle Of Suxnix",
    price: "$69",
    description: "(1 x 250 veggie caps bottle)",
    total: "$69 TOTAL",
    save: "Save 14%",
  },
  {
    title: "3 Bottles Of Suxnix",
    price: "$59",
    description: "(3 x 250 veggie caps bottle)",
    total: "$179 TOTAL",
    save: "Save 25% + Free Shipping",
    popular: true,
  },
  {
    title: "6 Bottles Of Suxnix",
    price: "$49",
    description: "(6 x 250 veggie caps bottle)",
    total: "$299 TOTAL",
    save: "Save 40% + Free Shipping",
  },
];

export default function Pricing() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">SUPPLEMENT PACKAGES</h2>
          <p className="text-gray-600">Choose the best plan for you</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`p-6 bg-white rounded-lg shadow-md text-center ${
                plan.popular ? "border-2 border-green-500" : ""
              }`}
            >
              <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
              <p className="text-gray-600 mb-4">{plan.description}</p>
              <div className="text-4xl font-bold text-green-500 mb-4">
                {plan.price}
              </div>
              <p className="text-gray-600 mb-4">{plan.total}</p>
              <p className="text-green-500 font-semibold mb-6">{plan.save}</p>
              <button className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
