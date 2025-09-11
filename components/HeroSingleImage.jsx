"use client";

import { Button } from "./ui/button";
import { motion } from "framer-motion";

export default function HeroSingleImage() {
  return (
    <section className="relative w-full h-[65vh] overflow-hidden">
      {/* Background Image */}
      <img
        src="/images/img5.jpg"
        alt="Featured Jersey"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay for darkening */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 text-white"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Limited Edition Jerseys</h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl">
          Grab your favorite limited edition jerseys before they’re gone!
        </p>
        <Button size="lg" variant="default">
          Shop Now
        </Button>
      </motion.div>
    </section>
  );
}
