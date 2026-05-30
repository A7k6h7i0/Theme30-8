"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-luxury-cream">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <Timeline />
      <Footer />
    </main>
  );
}
