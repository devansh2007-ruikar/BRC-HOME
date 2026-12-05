"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import BlockchainHero from "@/components/BlockchainHero";
import ScrollWipeSection from "@/components/ScrollWipeSection";
import GallerySection from "@/components/GallerySection";

export default function HomePage() {
  const [inverted, setInverted] = useState(false);

  return (
    <main className="min-h-screen w-full bg-paper text-charcoal">
      <Navbar inverted={inverted} />

      {/* 1. BLOCKCHAIN Mosaic Hero + Animated Light Blue / Black / White Grid */}
      <BlockchainHero />

      {/* 2. Pure Black (#000000) Inverted Wipe Section */}
      <ScrollWipeSection onInvertChange={setInverted} />

      {/* 3. Club Gallery Section */}
      <GallerySection />
    </main>
  );
}
