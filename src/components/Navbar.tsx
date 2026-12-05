"use client";

import React from "react";
import GooeyNav, { GooeyNavItem } from "./GooeyNav";

interface NavbarProps {
  inverted: boolean;
}

const ITEMS: GooeyNavItem[] = [
  { label: "Home", href: "#" },
  { label: "Focus", href: "#wipe-section" },
  { label: "Events", href: "#wipe-section" },
  { label: "Research", href: "#next-content" },
  { label: "Join Club", href: "#next-content" },
];

export default function Navbar({ inverted }: NavbarProps) {
  return (
    <div className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto">
        <GooeyNav
          items={ITEMS}
          initialActiveIndex={0}
          theme={inverted ? "dark" : "light"}
          size="md"
          frame={true}
          particleCount={15}
          spread={56}
          animationTime={600}
          timeVariance={300}
          gooeyness={0.5}
          wobble={0.5}
          hoverEffect={true}
          onChange={(_index, item) => {
            if (item.href === "#") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        />
      </div>
    </div>
  );
}
