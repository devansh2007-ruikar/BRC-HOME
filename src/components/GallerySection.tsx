"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";

const CRYPTO_LOGOS: LogoItem[] = [
  {
    title: "Bitcoin",
    hoverColor: "#F7931A",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="currentColor">
        <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M13.5 9.5v13M16.5 9.5v13M11.5 11.5h5.8c2.2 0 3.7 1.1 3.7 2.8 0 1.4-1 2.3-2.5 2.6 1.8.3 2.9 1.4 2.9 3 0 1.9-1.6 3.1-4 3.1h-5.9M13.5 16.8h4.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Ethereum",
    hoverColor: "#627EEA",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="currentColor">
        <path d="M16 3L7.5 16.5L16 21.5L24.5 16.5L16 3Z" fillOpacity="0.85" />
        <path d="M16 23.2L7.5 18.2L16 29L24.5 18.2L16 23.2Z" fillOpacity="0.65" />
      </svg>
    ),
  },
  {
    title: "Solana",
    hoverColor: "#14F195",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="currentColor">
        <path d="M7 9.5h15.5l2.5-2.5H9.5L7 9.5zm0 7.75h15.5l2.5-2.5H9.5l-2.5 2.5zm18 5.25H9.5L7 25h15.5l2.5-2.5z" />
      </svg>
    ),
  },
  {
    title: "Polygon",
    hoverColor: "#8247E5",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="2.2">
        <polygon points="10,7 16,10.5 16,17.5 10,21 4,17.5 4,10.5" />
        <polygon points="22,11 28,14.5 28,21.5 22,25 16,21.5 16,14.5" />
      </svg>
    ),
  },
  {
    title: "Chainlink",
    hoverColor: "#375BD2",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="3">
        <polygon points="16,4 26,10 26,22 16,28 6,22 6,10" />
      </svg>
    ),
  },
  {
    title: "Avalanche",
    hoverColor: "#E84142",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="currentColor">
        <path d="M16 5L5 25h6.5l4.5-8.5L20.5 25H27L16 5zm5.2 14.5l-2.7 5.5h5.5l-2.8-5.5z" />
      </svg>
    ),
  },
  {
    title: "Arbitrum",
    hoverColor: "#28A0F0",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="2.2">
        <polygon points="16,4 26,9.8 26,22.2 16,28 6,22.2 6,9.8" />
        <path d="M11 21l5-10 5 10M13 17h6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Optimism",
    hoverColor: "#FF0420",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="currentColor">
        <circle cx="11.5" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <path d="M19.5 11v10M19.5 11.5h3.5a3 3 0 010 6h-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Uniswap",
    hoverColor: "#FF007A",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 22c0-5 3.5-9 8-10l2-5 3 4c2.5 1.5 4 4.5 4 8 0 4-3 7-7 7h-5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="19" cy="14" r="1.3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Sui",
    hoverColor: "#4DA2FF",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M16 4c-4.5 6-8 10.5-8 15a8 8 0 0016 0c0-4.5-3.5-9-8-15z" />
        <path d="M12.5 19.5c1.5 1.5 5.5 1.5 7 0" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Toncoin",
    hoverColor: "#0098EA",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M6.5 9.5L16 26l9.5-16.5c.6-1-.1-2.5-1.3-2.5H7.8c-1.2 0-1.9 1.5-1.3 2.5z" strokeLinejoin="round" />
        <path d="M16 7v19" />
      </svg>
    ),
  },
  {
    title: "Cardano",
    hoverColor: "#0033AD",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="currentColor">
        <circle cx="16" cy="16" r="2.5" />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const rad = (a * Math.PI) / 180;
          return (
            <circle
              key={a}
              cx={16 + Math.cos(rad) * 7.5}
              cy={16 + Math.sin(rad) * 7.5}
              r="1.6"
            />
          );
        })}
        {[30, 90, 150, 210, 270, 330].map((a) => {
          const rad = (a * Math.PI) / 180;
          return (
            <circle
              key={a}
              cx={16 + Math.cos(rad) * 11.5}
              cy={16 + Math.sin(rad) * 11.5}
              r="1"
            />
          );
        })}
      </svg>
    ),
  },
];

type Category = "All" | "Hackathons" | "Workshops" | "Research";

interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  date: string;
  location: string;
  span: string;
  accent: string;
  pattern: "grid" | "nodes" | "blocks" | "waves" | "prism";
}

const CATEGORIES: Category[] = ["All", "Hackathons", "Workshops", "Research"];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "01",
    title: "ETHGlobal & Campus Hackathon Finals",
    category: "Hackathons",
    date: "NOV 2025",
    location: "Main Auditorium",
    span: "md:col-span-2 md:row-span-2 min-h-[260px] md:min-h-[420px]",
    accent: "#38BDF8",
    pattern: "nodes",
  },
  {
    id: "02",
    title: "Zero-Knowledge Circuits Lab",
    category: "Workshops",
    date: "OCT 2025",
    location: "Lab 204",
    span: "min-h-[200px] sm:min-h-[220px]",
    accent: "#0EA5E9",
    pattern: "blocks",
  },
  {
    id: "03",
    title: "Consensus & MEV Reading Group",
    category: "Research",
    date: "SEP 2025",
    location: "Seminar Room B",
    span: "min-h-[200px] sm:min-h-[220px]",
    accent: "#0284C7",
    pattern: "grid",
  },
  {
    id: "04",
    title: "Solidity Security & Audit Sprint",
    category: "Workshops",
    date: "AUG 2025",
    location: "Innovation Hub",
    span: "min-h-[200px] sm:min-h-[240px]",
    accent: "#38BDF8",
    pattern: "waves",
  },
  {
    id: "05",
    title: "48-Hour Protocol Buildathon",
    category: "Hackathons",
    date: "APR 2025",
    location: "Engineering Hall",
    span: "md:col-span-2 min-h-[200px] sm:min-h-[240px]",
    accent: "#0EA5E9",
    pattern: "prism",
  },
];

function ArtworkPattern({
  pattern,
  accent,
}: {
  pattern: GalleryItem["pattern"];
  accent: string;
}) {
  if (pattern === "nodes") {
    return (
      <svg
        viewBox="0 0 400 260"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="400" height="260" fill="#09090B" />
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
          {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
            <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="260" />
          ))}
          {[40, 80, 120, 160, 200, 240].map((y) => (
            <line key={`hy-${y}`} x1="0" y1={y} x2="400" y2={y} />
          ))}
        </g>
        <g stroke={accent} strokeWidth="1.5" strokeOpacity="0.65" fill="none">
          <path d="M70 180 L145 95 L235 140 L325 65" />
          <path d="M145 95 L200 50 L290 175 L235 140" />
          <path d="M70 180 L165 205 L290 175" />
        </g>
        {[
          [70, 180],
          [145, 95],
          [200, 50],
          [235, 140],
          [325, 65],
          [290, 175],
          [165, 205],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="10" fill={accent} fillOpacity="0.18" />
            <circle cx={cx} cy={cy} r="4" fill={accent} />
          </g>
        ))}
      </svg>
    );
  }

  if (pattern === "blocks") {
    return (
      <svg
        viewBox="0 0 320 200"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="320" height="200" fill="#09090B" />
        {[0, 1, 2, 3, 4].map((col) =>
          [0, 1, 2].map((row) => {
            const active = (col + row) % 2 === 0;
            return (
              <rect
                key={`${col}-${row}`}
                x={28 + col * 56}
                y={26 + row * 52}
                width="42"
                height="40"
                rx="4"
                fill={active ? accent : "rgba(255,255,255,0.04)"}
                fillOpacity={active ? 0.22 : 1}
                stroke={active ? accent : "rgba(255,255,255,0.12)"}
                strokeWidth="1"
              />
            );
          })
        )}
      </svg>
    );
  }

  if (pattern === "grid") {
    return (
      <svg
        viewBox="0 0 320 200"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="320" height="200" fill="#FFFFFF" />
        <g stroke="rgba(9,9,11,0.08)" strokeWidth="1">
          {[32, 64, 96, 128, 160, 192, 224, 256, 288].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="200" />
          ))}
          {[32, 64, 96, 128, 160].map((y) => (
            <line key={y} x1="0" y1={y} x2="320" y2={y} />
          ))}
        </g>
        <circle
          cx="160"
          cy="100"
          r="54"
          fill="none"
          stroke={accent}
          strokeWidth="2"
        />
        <circle
          cx="160"
          cy="100"
          r="32"
          fill={accent}
          fillOpacity="0.16"
          stroke="#09090B"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (pattern === "waves") {
    return (
      <svg
        viewBox="0 0 320 200"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="320" height="200" fill="#09090B" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M0 ${45 + i * 22} Q 80 ${15 + i * 22}, 160 ${45 + i * 22} T 320 ${45 + i * 22}`}
            fill="none"
            stroke={i % 2 === 0 ? accent : "rgba(255,255,255,0.22)"}
            strokeWidth="1.5"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 200"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="400" height="200" fill="#09090B" />
      <g
        fill="none"
        stroke={accent}
        strokeWidth="1.6"
        transform="translate(200, 100)"
      >
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <polygon points="0,12 28,28 28,60 0,76 -28,60 -28,28" />
            <path d="M0 44 L0 12 M0 44 L28 60 M0 44 L-28 60" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function GallerySection() {
  const [filter, setFilter] = useState<Category>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="next-content"
      className="relative z-10 -mt-[135vh] min-h-screen w-full bg-paper pt-[32vh] pb-14 sm:pt-[36vh] sm:pb-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid mask-radial-fade" />

      {/* Top Crypto Coins LogoLoop */}
      <div className="relative z-10 mb-10 border-y border-charcoal/10 bg-white/75 py-3.5 backdrop-blur-sm sm:mb-14 sm:py-4">
        <LogoLoop
          logos={CRYPTO_LOGOS}
          speed={85}
          direction="left"
          logoHeight={22}
          gap={36}
          hoverSpeed={0}
          scaleOnHover
          labels="inline"
          muted={0.45}
          ariaLabel="Crypto ecosystems and protocols"
        />
      </div>

      <div
        id="club-gallery"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-8 lg:px-12"
      >
        {/* Section Header + Filters */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
              03 / ARCHIVE &amp; MOMENTS
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-charcoal sm:text-5xl">
              Club Gallery
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
              Highlights from our hackathons, zero-knowledge workshops, and
              weekly protocol research sessions.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Gallery category filter"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`min-h-[40px] rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-colors duration-200 ${
                    active
                      ? "border-charcoal bg-charcoal text-white"
                      : "border-charcoal/15 bg-white/90 text-charcoal/70 hover:border-charcoal/40 hover:text-charcoal"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                onClick={() => setSelected(item)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className={`group relative flex flex-col overflow-hidden rounded-xl border border-charcoal/15 bg-white text-left transition-colors duration-200 hover:border-electric ${item.span}`}
              >
                {/* Visual Canvas / Replace with <img src="..." /> anytime */}
                <div className="relative flex-1 w-full overflow-hidden">
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <ArtworkPattern
                      pattern={item.pattern}
                      accent={item.accent}
                    />
                  </div>

                  {/* Top-left index & category badge */}
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded bg-[#38BDF8] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-black">
                      {item.id}
                    </span>
                    <span className="rounded border border-white/20 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Caption Bar */}
                <div className="flex items-center justify-between gap-4 border-t border-charcoal/10 bg-white px-4 py-3.5">
                  <div>
                    <h3 className="text-sm font-semibold tracking-tight text-charcoal sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] text-charcoal/55">
                      {item.date} &middot; {item.location}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-charcoal/15 font-mono text-xs text-charcoal transition-colors duration-200 group-hover:border-electric group-hover:bg-electric group-hover:text-white"
                  >
                    &nearr;
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Crypto Coins LogoLoop */}
      <div className="relative z-10 mt-16 border-y border-charcoal/10 bg-white/75 py-4 backdrop-blur-sm">
        <LogoLoop
          logos={CRYPTO_LOGOS}
          speed={90}
          direction="right"
          logoHeight={26}
          gap={48}
          hoverSpeed={0}
          scaleOnHover
          labels="inline"
          muted={0.45}
          ariaLabel="Crypto ecosystems and protocols"
        />
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-2xl border border-white/15 bg-black text-white shadow-2xl"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ArtworkPattern
                  pattern={selected.pattern}
                  accent={selected.accent}
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#38BDF8]">
                    {selected.category} &middot; {selected.date}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    {selected.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-white/60">
                    {selected.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="min-h-[44px] shrink-0 rounded-full border border-white/20 px-5 py-2 font-mono text-xs text-white transition-colors hover:bg-white hover:text-black"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

