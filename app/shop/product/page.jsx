"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ShopByProduct() {
  const products = [
    {
      name: "Jerseys",
      desc: "Shop premium Kits collections",
      image: "/images/img1.jpg",
    },
    {
      name: "Training",
      desc: "Train like a pro with our gear.",
      image: "/images/img2.jpg",
    },
    {
      name: "Footwear",
      desc: "Step up your game with our Footwear.",
      image: "/images/img3.jpg",
    },
    {
      name: "Accessories",
      desc: "Complete your look with Accessories",
      image: "/images/img4.jpg",
    },
  ];

  return (
    <section className="pb-8">
      {/* Products Section */}
      <h1 className="text-3xl font-bold px-4 pt-8 text-center">Shop by Product</h1>
      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-2 pt-8">
        {products.map((product, index) => (
          <motion.div
            key={product.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <Card className="rounded-2xl shadow-md hover:shadow-xl overflow-hidden group transition-all">
              <div className="relative w-full h-48">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  {product.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{product.desc}</p>
                <Button variant="outline" className="group-hover:scale-105 transition-all">
                  Shop {product.name}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
