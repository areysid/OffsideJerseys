import FeaturedJerseys from "@/components/FeaturedCollections";
import FeaturedCollections from "@/components/FeaturedCollections";
import Features from "@/components/features";
import Footer from "@/components/footer";
import Hero from "@/components/Hero";
import HeroSingleImage from "@/components/HeroSingleImage";
import JerseyShowcase from "@/components/ProductCard";
import ShopByLeague from "@/components/ShopByLeagues";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex-col">
    <Hero />
    {/* <FeaturedCollections />   */}
    <FeaturedJerseys />
    <JerseyShowcase />
    <HeroSingleImage />
    <ShopByLeague />
    <Features />
    </main>
  );
}
