"use client";

import React, { useEffect, useId, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import GooeyNav, { GooeyNavItem } from "./GooeyNav";

interface NavbarProps {
  inverted: boolean;
}

const ITEMS: GooeyNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/#club-gallery" },
  { label: "About", href: "/#about-story" },
  { label: "Perks", href: "/#member-advantages" },
  { label: "Contributors", href: "/contributors" },
  { label: "Contact", href: "/#footer" },
];

function RbuCubeLogo({ className = "h-7 w-7" }: { className?: string }) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 200 200"
      className={`${className} animate-[spin_14s_linear_infinite] motion-reduce:animate-none`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {[0, 72, 144, 216, 288].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 100 100)`}>
            <polygon points="100,110 131.2,128 131.2,164 100,182 68.8,164 68.8,128" />
            <path d="M100 146 L100 110 M100 146 L131.2 164 M100 146 L68.8 164" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function Navbar({ inverted }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isContributors = pathname === "/contributors";

  const [activeIndex, setActiveIndex] = useState(isContributors ? 4 : 0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (isContributors) {
      setActiveIndex(4);
      return;
    }

    const sectionIds = ["club-gallery", "about-story", "member-advantages", "footer"];
    const indexMap = [1, 2, 3, 5];

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 80) {
        setActiveIndex(5);
        return;
      }

      const probeY = window.innerHeight * 0.42;
      let next = 0;

      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          next = indexMap[i];
        }
      }

      setActiveIndex(next);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [isContributors]);

  const navigateTo = (index: number, item: GooeyNavItem) => {
    setActiveIndex(index);
    setMobileOpen(false);
    const href = item.href || "/";

    if (href === "/contributors") {
      router.push("/contributors");
      return;
    }

    if (href === "/") {
      if (pathname !== "/") {
        router.push("/");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (href.startsWith("/#")) {
      const hash = href.slice(1);
      if (pathname !== "/") {
        router.push(href);
      } else {
        const target = document.querySelector(hash);
        target?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none sm:top-5">
      {/* Desktop Combined Logo + GooeyNav Pill (>= 768px) */}
      <div className="hidden justify-center md:flex">
        <div
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border p-1.5 backdrop-blur-xl transition-colors duration-300 ${
            inverted
              ? "border-white/10 bg-[#26232e]/70 text-[#f4f4f5] shadow-[0_22px_44px_-20px_rgba(0,0,0,0.8),0_6px_16px_-8px_rgba(0,0,0,0.5)]"
              : "border-charcoal/10 bg-[#f0f0f3]/80 text-[#27272a] shadow-[0_22px_44px_-22px_rgba(24,24,27,0.3),0_6px_16px_-10px_rgba(24,24,27,0.16)]"
          }`}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo(0, ITEMS[0]);
            }}
            aria-label="Blockchain RBU Chapter Home"
            className="inline-flex items-center gap-2 rounded-full pl-3 pr-2 py-1.5 transition-opacity hover:opacity-80"
          >
            <RbuCubeLogo className="h-6 w-6 shrink-0" />
            <span className="font-mono text-xs font-bold tracking-[0.12em] uppercase">
              RBU
            </span>
          </a>

          <span
            aria-hidden="true"
            className={`h-5 w-px ${inverted ? "bg-white/15" : "bg-charcoal/15"}`}
          />

          <GooeyNav
            items={ITEMS}
            activeIndex={activeIndex}
            theme={inverted ? "dark" : "light"}
            size="md"
            frame={false}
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
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo(0, ITEMS[0]);
            }}
            className="inline-flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.14em] uppercase"
          >
            <RbuCubeLogo className="h-6 w-6 shrink-0" />
            <span>BLOCKCHAIN RBU</span>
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
