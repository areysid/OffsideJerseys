"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const dummySimilarJerseys = [
  { name: "Manchester United Home", price: 2499, image: "/featured/football1.jpg" },
  { name: "Real Madrid Away", price: 2599, image: "/featured/football2.jpg" },
  { name: "Liverpool Third", price: 2699, image: "/featured/football3.jpg" },
  { name: "Barcelona Classic", price: 2799, image: "/featured/football4.jpg" },
];

export default function JerseyProductPage() {
  const productImages = [
    "/featured/football6.jpg",
    "/sizechart.jpg",
  ];

  const [selectedImage, setSelectedImage] = useState(productImages[0]);
  const [printOption, setPrintOption] = useState("none");
  const [size, setSize] = useState("S");
  const [badge, setBadge] = useState("badge1");

  return (
    <main className="max-w-7xl mx-auto px-4 md:py-10 py-0 bg-white mt-10">
      {/* Mobile Layout: Vertical stack */}
      <div className="flex flex-col md:flex-row md:gap-10">
        {/* Product Image and Thumbnails */}
        <div className="md:w-[55%] flex flex-col space-y-4">
          <div className="w-full h-[300px] md:h-[450px] relative bg-white">
            <Image
              src={selectedImage}
              alt="Selected Jersey"
              fill
              className="object-contain rounded-md shadow-lg"
            />
          </div>

          <div className="flex gap-8 overflow-x-auto py-2">
            {productImages.map((img, index) => (
              <div
                key={index}
                className={`cursor-pointer border rounded-md ${selectedImage === img ? 'border-blue-500' : 'border-gray-300'}`}
                onClick={() => setSelectedImage(img)}
              >
                <div className="relative md:w-32 md:h-40 w-16 h-20">
                  <Image
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover rounded-md"
                  />
                </div>
              </div>

            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="md:w-[45%] space-y-6 mt-6 md:mt-0">
          <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-wider">MANCHESTER UNITED HOME JERSEY</h1>
          <p className="text-lg md:text-xl font-semibold">Rs. 2499</p>
          <p className="text-sm text-gray-500">Tax included. Shipping calculated at checkout.</p>

          {/* Dropdowns with Labels and Selected Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Size</label>
              <select
                className="p-2 border rounded-md w-full mt-1"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                <option value="S">Small</option>
                <option value="M">Medium</option>
                <option value="L">Large</option>
                <option value="XL">X-Large</option>
              </select>
              <p className="text-sm text-gray-600 mt-1">Selected: {size}</p>
            </div>

            <div>
              <label className="text-sm font-medium">Printed</label>
              <select
                className="p-2 border rounded-md w-full mt-1"
                value={printOption}
                onChange={(e) => setPrintOption(e.target.value)}
              >
                <option value="none">None</option>
                <option value="yes">Yes - Printed</option>
              </select>
              <p className="text-sm text-gray-600 mt-1">Selected: {printOption === "none" ? "None" : "Yes - Printed"}</p>
            </div>

            <div>
              <label className="text-sm font-medium">Arm Badges</label>
              <select
                className="p-2 border rounded-md w-full mt-1"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
              >
                <option value="badge1">Badge 1</option>
                <option value="badge2">Badge 2</option>
                <option value="badge3">Badge 3</option>
              </select>
              <p className="text-sm text-gray-600 mt-1">Selected: {badge}</p>
            </div>
          </div>

          {printOption === "yes" && (
            <div className="grid grid-cols-1 gap-4">
              <input type="text" placeholder="Name on Jersey" className="p-2 border rounded-md w-full" />
              <input type="text" placeholder="Number on Jersey" className="p-2 border rounded-md w-full" />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 mt-4">
            <Button className="w-full">Add to Cart</Button>
            <Button variant="secondary" className="w-full">Buy Now</Button>
          </div>

          {/* Tabs Section */}
          <Tabs defaultValue="features" className="space-y-4 mt-10 md:mt-20">
            <TabsList>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="washing">Washing Instructions</TabsTrigger>
              <TabsTrigger value="ironing">Ironing Rules</TabsTrigger>
            </TabsList>

            <TabsContent value="features">
              <ul className="list-disc list-inside space-y-1">
                <li>High quality polyester material</li>
                <li>Official club print</li>
                <li>Durable stitching</li>
                <li>Machine washable</li>
              </ul>
            </TabsContent>

            <TabsContent value="washing">
              <p>Wash cold with similar colors, do not bleach. Use mild detergent.</p>
            </TabsContent>

            <TabsContent value="ironing">
              <p>Do not iron directly on print. Use low heat setting only.</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* You May Also Like */}
      <section className=" py-10 mt-10 md:mt-16">
        <h2 className="text-xl md:text-2xl font-bold text-center mb-6 capitalize">You may also like</h2>
        <div className="grid grid-cols-2 md:flex md:justify-between gap-4 flex-wrap px-0 md:px-10">
          {dummySimilarJerseys.map((item, idx) => (
            <Card key={idx} className="w-full md:w-[20%] text-center p-0 border border-gray-200 rounded-md hover:scale-105 transform transition-transform">
              <CardHeader className="p-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={300}
                  height={300}
                  className="w-full h-40 md:h-48 object-cover"
                />
              </CardHeader>
              <CardContent className="p-2">
                <CardTitle className="text-sm md:text-md font-medium">{item.name}</CardTitle>
                <p className="text-gray-600 text-sm mt-1">₹{item.price.toLocaleString()}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}