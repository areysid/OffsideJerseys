"use client";

import { motion } from "framer-motion";

export default function ShopByLeague() {
  const leagues = [
    { name: "Premier League", logo: "/images/img1.jpg" },
    { name: "La Liga", logo: "/images/img2.jpg" },
    { name: "Serie A", logo: "/images/img3.jpg" },
    { name: "Bundesliga", logo: "/images/img4.jpg" },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50 text-center w-full">
      <h2 className="text-3xl font-bold mb-12">Shop by League</h2>
      
      {/* Grid for equal spacing */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-7xl mx-auto">
        {leagues.map((league, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex flex-col items-center"
          >
            <img
              src={league.logo}
              alt={league.name}
              className="w-32 h-32 rounded-full object-cover shadow-md hover:scale-110 transition-transform"
            />
            <span className="mt-4 font-medium">{league.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
