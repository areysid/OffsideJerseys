"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

export default function JerseyShowcase() {
  const jerseys = [
    { name: "Manchester United Home", price: "$120", image: "/images/img6.jpg" },
    { name: "Real Madrid Away", price: "$115", image: "/images/img7.jpg" },
    { name: "Barcelona Third Kit", price: "$125", image: "/images/img8.jpg" },
  ];

  return (
    <section className="py-16 px-6 text-center">
      <h2 className="text-3xl font-bold mb-12">Top Jerseys</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {jerseys.map((jersey, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <Card className="hover:shadow-2xl hover:scale-105 transition-transform">
              <img
                src={jersey.image}
                alt={jersey.name}
                className="w-full h-64 object-cover rounded-t-lg"
              />
              <CardContent>
                <CardTitle>{jersey.name}</CardTitle>
                <p className="text-gray-600">{jersey.price}</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Add to Cart</Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
