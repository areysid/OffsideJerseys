"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { motion } from "framer-motion";


// Dummy data for jerseys
const footballJerseys = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `Football Jersey ${i + 1}`,
  image: `/featured/football${i + 1}.jpg`,
  price: 1500 + i * 100,
}));

const f1Jerseys = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `F1 Jersey ${i + 1}`,
  image: `/F1/F${i + 1}.jpg`,
  price: 2000 + i * 100,
}));

const nbaJerseys = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `NBA Jersey ${i + 1}`,
  image: `NBA/nba${i + 1}.jpg`,
  price: 1800 + i * 100,
}));

const categories = [
  { label: "Featured Football Jerseys", data: footballJerseys },
  { label: "Featured F1 Jerseys", data: f1Jerseys },
  { label: "Featured NBA Jerseys", data: nbaJerseys },
];

export default function FeaturedJerseys() {
  return (
    <section className="py-12 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        {categories.map((cat) => (
          <div key={cat.label} className="mb-12">
            <h3 className="text-3xl font-semibold mb-6 pt-14">{cat.label}</h3>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8 justify-items-center"
            >
              {cat.data.map((jersey) => (
                <Card
                  key={jersey.id}
                  className="w-full max-w-[220px] text-center p-0 border border-gray-200 rounded-none transform transition-transform duration-300 ease-in-out hover:bg-gray-100 hover:scale-105"
                >
                  <CardHeader className="p-0">
                    <img
                      src={jersey.image}
                      alt={jersey.name}
                      className="w-full h-52 object-cover"
                    />
                  </CardHeader>
                  <CardContent className="p-2">
                    <CardTitle className="text-md font-medium">{jersey.name}</CardTitle>
                    <p className="text-gray-600 text-sm mt-1">₹{jersey.price.toLocaleString()}</p>
                  </CardContent>
                </Card>

              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>

  );
}
