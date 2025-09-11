"use client";

import { FaStar, FaShippingFast, FaHeadset } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Features() {
  const featureList = [
    {
      title: "High Quality",
      description: "Premium jerseys with authentic materials and stitching.",
      icon: <FaStar className="text-blue-600 w-10 h-10 mb-4" />,
    },
    {
      title: "Fast Shipping",
      description: "Get your orders delivered quickly and safely to your door.",
      icon: <FaShippingFast className="text-blue-600 w-10 h-10 mb-4" />,
    },
    {
      title: "Great Support",
      description: "We’re here to help you with any questions or issues.",
      icon: <FaHeadset className="text-blue-600 w-10 h-10 mb-4" />,
    },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Why Choose Us</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {featureList.map((feature, idx) => (
          <motion.div
            key={idx}
            className="p-8 bg-white rounded-lg shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
          >
            {feature.icon}
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
