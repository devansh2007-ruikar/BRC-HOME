"use client";

import React, { useEffect, useState } from "react";
import GooeyNav, { GooeyNavItem } from "./GooeyNav";

interface NavbarProps {
  inverted: boolean;
}

const ITEMS: GooeyNavItem[] = [
  { label: "Home", href: "#" },
  { label: "Gallery", href: "#club-gallery" },
  { label: "About", href: "#about-story" },
  { label: "Perks", href: "#member-advantages" },
  { label: "Contact", href: "#footer" },
];

export default function Navbar({ inverted }: NavbarProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["club-gallery", "about-story", "member-advantages", "footer"];

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 80) {
        setActiveIndex(4);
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

  const navigateTo = (index: number, item: GooeyNavItem) => {
    setActiveIndex(index);
    setMobileOpen(false);
    if (item.href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (item.href?.startsWith("#")) {
      const target = document.querySelector(item.href);
      target?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none sm:top-5">
      {/* Desktop GooeyNav (>= 768px) */}
      <div className="hidden justify-center md:flex">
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
            onChange={navigateTo}
          />
        </div>
      </div>

      {/* Mobile Pill + Thumb-Friendly Drawer (< 768px) */}
      <div className="pointer-events-auto mx-auto max-w-md md:hidden">
        <div
          className={`flex min-h-[48px] items-center justify-between rounded-full border px-4 py-1.5 backdrop-blur-xl transition-colors duration-300 ${
            inverted
              ? "border-white/15 bg-charcoal/85 text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
              : "border-charcoal/10 bg-white/90 text-charcoal shadow-[0_12px_32px_rgba(9,9,11,0.08)]"
          }`}
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigateTo(0, ITEMS[0]);
            }}
            className="font-mono text-xs font-bold tracking-[0.14em] uppercase"
          >
            BLOCKCHAIN RBU
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border px-3 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors ${
              inverted
                ? "border-white/15 bg-white/10 text-white"
                : "border-charcoal/15 bg-charcoal/5 text-charcoal"
            }`}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className={`mt-2 flex flex-col gap-1 rounded-2xl border p-2 backdrop-blur-xl transition-colors ${
              inverted
                ? "border-white/15 bg-charcoal/95 text-white shadow-2xl"
                : "border-charcoal/10 bg-white/95 text-charcoal shadow-xl"
            }`}
          >
            {ITEMS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(idx, item);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors ${
                    active
                      ? inverted
                        ? "bg-white text-charcoal"
                        : "bg-charcoal text-white"
                      : inverted
                        ? "text-white/80 hover:bg-white/10"
                        : "text-charcoal/80 hover:bg-charcoal/5"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] opacity-60">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
