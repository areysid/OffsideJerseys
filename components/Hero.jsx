"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Hero() {
  const images = [
    "/Banners/Banner1.jpg",
    "/Banners/Banner2.jpg",
    "/Banners/Banner3.jpg",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handlePrev = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  return (
    <section className="relative text-white max-sm:py-12 sm:py-28 px-6 text-center overflow-hidden">
      {/* Image Carousel */}
      <div className="absolute top-0 left-0 w-full h-full">
        {images.map((src, index) => (
          <motion.img
            key={index}
            src={src}
            alt={`Hero image ${index + 1}`}
            className="absolute top-0 left-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentImage ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="absolute max-sm:bottom-10 bottom-4 right-4 z-20 flex gap-2">
        <Button
          size="icon"
          variant="default"
          className="bg-gray-800 text-white hover:bg-gray-700"
          onClick={handlePrev}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <Button
          size="icon"
          variant="default"
          className="bg-gray-800 text-white hover:bg-gray-700"
          onClick={handleNext}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>

      {/* Motion container for content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-sm:pb-16"
      >
        <Badge variant="secondary" className="mb-4 inline-block">
          New Collection
        </Badge>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
          Welcome to Offside Jerseys
        </h1>
        <p className="text-sm sm:text-base md:text-lg mb-10 max-w-2xl mx-auto">
          Your one-stop shop for authentic football jerseys, fan gear, and more. Gear up for every match and show your team spirit!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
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
        </div>
      </motion.div>
    </section>
  );
}