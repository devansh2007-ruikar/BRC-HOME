"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import BlockchainHero from "@/components/BlockchainHero";
import ScrollWipeSection from "@/components/ScrollWipeSection";
import GallerySection from "@/components/GallerySection";
import AboutClubScrollSection from "@/components/AboutClubScrollSection";
import MovingGallerySection from "@/components/MovingGallerySection";
import MemberAdvantagesSection from "@/components/MemberAdvantagesSection";
import FooterSection from "@/components/FooterSection";

export default function HomePage() {
  const [inverted, setInverted] = useState(false);

  return (
    <main className="min-h-screen w-full bg-paper text-charcoal">
      <Navbar inverted={inverted} />

      {/* 1. BLOCKCHAIN Mosaic Hero + Animated Light Blue / Black / White Grid */}
      <BlockchainHero />

      {/* 2. Pure Black (#000000) Inverted Wipe Section */}
      <ScrollWipeSection onInvertChange={setInverted} />

      {/* 3. Event & Club Gallery Section */}
      <GallerySection />

      {/* 4. About Our Club (White -> Light Blue + Mosaic Title + Story & Objectives) */}
      <AboutClubScrollSection />

      {/* 5. Left-to-Right Moving Gallery after About Our Club */}
      <MovingGallerySection />

      {/* 6. Member Advantages — Why Join The Chapter? */}
      <MemberAdvantagesSection />

      {/* 6. Footer + Top & Bottom Bitcoin Logo Chains */}
      <FooterSection />
    </main>
  );
}
