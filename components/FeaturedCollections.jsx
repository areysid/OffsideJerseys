"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { useRouter } from 'next/navigation';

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
  image: `/NBA/nba${i + 1}.jpg`,
  price: 1800 + i * 100,
}));

const categories = [
  { label: "Football Jerseys", data: footballJerseys, id: "football" },
  { label: "F1 Jerseys", data: f1Jerseys, id: "f1" },
  { label: "NBA Jerseys", data: nbaJerseys, id: "nba" },
];

export default function FeaturedJerseys() {
  const router = useRouter();

  const handleCardClick = () => {
    router.push("/shop/item/");
  };

  return (
    <section className="bg-gray-50">
      {/* Full Width Top Image */}
      <img src="/scratch.png" alt="Banner" className="w-full h-full object-cover" />

      {/* In-Page Link Tabs (Visible Only on Mobile) */}
      <div className="max-w-7xl mx-auto px-6 mt-8 block md:hidden">
        <Tabs defaultValue="football" className="w-full">
          <TabsList className="justify-center mb-8 border-b border-gray-300">
            {categories.map((cat) => (
              <TabsTrigger key={cat.id} value={cat.id} className="px-4 py-2 text-gray-700 hover:text-blue-600">
                <a href={`#${cat.id}`} className="border-b-2 border-transparent hover:border-blue-500">
                  {cat.label}
                </a>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Featured Jersey Sections */}
      <div className="max-w-7xl mx-auto px-6 mt-6 md:mt-24">
        {categories.map((cat) => (
          <div key={cat.id} id={cat.id} className="mb-12 scroll-mt-24">
            <h3 className="text-3xl font-semibold mb-6 text-center">{`Featured ${cat.label}`}</h3>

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
                  onClick={() => handleCardClick()}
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
                    <p className="text-gray-600 text-sm mt-1">
                      ₹{jersey.price.toLocaleString()}
                    </p>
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
