"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Search,
  X,
  Trophy,
  Landmark,
  Calendar,
} from "lucide-react";

export default function TeamShopPage() {
  const params = useParams();
  const teamSlug = params.team; // e.g. "manchester-united"

  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [showSearch, setShowSearch] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  // Fetch team data from API
  useEffect(() => {
    if (!teamSlug) return;

    setLoading(true);
    fetch(`/api/teams/${teamSlug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Team not found");
        return res.json();
      })
      .then((data) => {
        setTeam(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [teamSlug]);

  if (loading) return <p className="text-center mt-20">Loading...</p>;
  if (error)
    return (
      <div className="text-center mt-20 text-xl font-semibold text-gray-600">
        {error}
      </div>
    );
  if (!team)
    return (
      <div className="text-center mt-20 text-xl font-semibold text-gray-600">
        Team not found
      </div>
    );

  // Filter + Sort Logic
  let products = team.products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "low") {
    products = [...products].sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    products = [...products].sort((a, b) => b.price - a.price);
  } else if (sort === "newest") {
    products = [...products].sort((a, b) => b.id - a.id);
  }

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    setCartOpen(true);
  };

  return (
    <section className="px-6 py-12 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="relative mb-12 overflow-hidden rounded-2xl shadow-xl">
        <img
          src={team.heroImage || "/test.jpg"}
          alt={`${team.name} Hero`}
          className="w-full h-[45vh] object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center text-white px-6">
          <motion.img
            src={team.logoUrl || "/Teams/united1.png"}
            alt={`${team.name} Logo`}
            className="w-28 h-28 mb-6 rounded-full border-4 border-white shadow-md bg-white p-2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.h1
            className="text-4xl md:text-5xl font-bold"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {team.name} Official Store
          </motion.h1>
          <motion.p
            className="mt-3 text-lg max-w-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Shop the latest merchandise, jerseys, and fan gear for true {team.name} supporters.
          </motion.p>
        </div>
      </div>

      {/* Team Info Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 text-center">
        <div className="p-6 rounded-xl shadow bg-white">
          <Calendar className="mx-auto mb-2 w-8 h-8 text-green-600" />
          <p className="font-semibold">Founded</p>
          <p className="text-gray-600">{team.founded || "1878"}</p>
        </div>
        <div className="p-6 rounded-xl shadow bg-white">
          <Landmark className="mx-auto mb-2 w-8 h-8 text-green-600" />
          <p className="font-semibold">Stadium</p>
          <p className="text-gray-600">{team.stadium || "Old Trafford"}</p>
        </div>
        <div className="p-6 rounded-xl shadow bg-white">
          <Trophy className="mx-auto mb-2 w-8 h-8 text-green-600" />
          <p className="font-semibold">Trophies</p>
          <p className="text-gray-600">{team.trophies || "68+"}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
        {/* Search Toggle */}
        <div className="relative w-full md:w-1/3 flex items-center">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setShowSearch((prev) => !prev)}
          >
            <Search className="w-5 h-5" />
          </Button>

          <AnimatePresence>
            {showSearch && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "100%", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute left-12"
              >
                <Input
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full"
                  autoFocus
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Select onValueChange={(val) => setSort(val)} defaultValue="default">
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Default</SelectItem>
            <SelectItem value="low">Price: Low to High</SelectItem>
            <SelectItem value="high">Price: High to Low</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.length > 0 ? (
          products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition group">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-56 object-cover group-hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <h3 className="font-semibold text-xl">{product.name}</h3>
                    <p className="text-gray-600">${product.price}</p>
                    <Button
                      className="w-full flex items-center gap-2 mt-2"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">
            No products found.
          </p>
        )}
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 right-0 w-80 h-full bg-white shadow-2xl z-50 p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Your Cart</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCartOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4">
              {cart.length > 0 ? (
                cart.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 border-b pb-3"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-600">${item.price}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">Cart is empty.</p>
              )}
            </div>
            <div className="mt-6">
              <Button className="w-full">Checkout</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
