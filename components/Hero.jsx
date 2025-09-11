// components/hero.jsx
"use client";

import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-32 px-6 text-center overflow-hidden">
      
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <svg className="w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50%" cy="30%" r="200" fill="white" />
          <circle cx="80%" cy="70%" r="150" fill="white" />
        </svg>
      </div>

      {/* Motion container for smooth entrance */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <Badge variant="secondary" className="mb-4 inline-block">
          New Collection
        </Badge>

        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Welcome to Offside Jerseys
        </h1>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Your one-stop shop for authentic football jerseys, fan gear, and more. Gear up for every match and show your team spirit!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {/* Primary CTA with tooltip */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="lg" variant="default">
                  Shop Now
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                Explore our latest jerseys and offers
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* Secondary CTA */}
          {/* <Button size="lg" variant="ghost">
            Explore Collections
          </Button> */}
        </div>
      </motion.div>
    </section>
  );
}
