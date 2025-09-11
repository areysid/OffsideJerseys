"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import Link from "next/link";

export default function ShopByTeam() {
  const teams = [
    "Manchester United",
    "Real Madrid",
    "Barcelona",
    "Chelsea",
    "Liverpool",
    "Arsenal",
    "Manchester City",
    "Bayern Munich",
    "Paris Saint-Germain",
    "Juventus",
    "Inter Milan",
    "AC Milan",
  ];

  return (
    <section className="px-6 pb-16 pt-12 bg-gradient-to-b from-gray-50 to-white">
      <h1 className="text-4xl font-extrabold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
        Shop by Team
      </h1>

      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {teams.map((team, i) => (
          <motion.div
            key={team}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="rounded-2xl shadow-md hover:shadow-2xl transition-all bg-white/70 backdrop-blur-md border border-gray-200 flex flex-col justify-between">
              <div>
                <CardHeader className="flex items-center gap-3">
                  <img src="/Teams/united1.png" className="w-10 h-10 text-blue-600" />
                  <CardTitle className="text-lg font-semibold">{team}</CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-gray-600 mb-4 text-sm mt-2">
                    Explore all official {team} kits and merchandise.
                  </p>
                </CardContent>
              </div>

              <div className="px-6 pb-6">
                <Button size="sm" className="w-full rounded-full">
                  <Link href={`/shop/team/${team.toLowerCase().replace(/\s+/g, "-")}`}>
                      Shop {team}
                  </Link>
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
