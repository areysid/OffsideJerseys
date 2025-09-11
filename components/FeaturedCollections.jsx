"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { motion } from "framer-motion";

export default function FeaturedCollections() {
  const collections = [
    { title: "Top Clubs", image: "/images/img1.jpg" },
    { title: "Legends", image: "/images/img2.jpg" },
    { title: "Limited Editions", image: "/images/img3.jpg" },
    { title: "Fan Gear", image: "/images/img4.jpg" },
  ];

  return (
    <section className="py-16 px-6 text-center">
      <h2 className="text-3xl font-bold mb-12">Featured Collections</h2>
      <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {collections.map((col, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
          >
            <Card className="hover:shadow-2xl hover:scale-105 transition-transform">
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-56 object-cover rounded-t-lg"
              />
              <CardContent>
                <CardTitle className="text-lg font-semibold">{col.title}</CardTitle>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
