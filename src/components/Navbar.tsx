"use client";

import React, { useEffect, useState } from "react";
import GooeyNav, { GooeyNavItem } from "./GooeyNav";

interface NavbarProps {
  inverted: boolean;
}

const ITEMS: GooeyNavItem[] = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about-story" },
  { label: "Perks", href: "#member-advantages" },
  { label: "Contact", href: "#footer" },
];

export default function Navbar({ inverted }: NavbarProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sectionIds = ["about-story", "member-advantages", "footer"];

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 80) {
        setActiveIndex(3);
        return;
      }

      const probeY = window.innerHeight * 0.42;
      let next = 0;

      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          next = i + 1;
        }
      }

      setActiveIndex(next);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  return (
    <div className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto">
        <GooeyNav
          items={ITEMS}
          activeIndex={activeIndex}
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
          onChange={(index, item) => {
            setActiveIndex(index);
            if (item.href === "#") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else if (item.href?.startsWith("#")) {
              const target = document.querySelector(item.href);
              target?.scrollIntoView({ behavior: "smooth" });
            }
          }}
        />
      </div>
    </div>
  );
}
