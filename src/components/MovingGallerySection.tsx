"use client";

import React, { useState } from "react";

interface GalleryCard {
  id: string;
  image: string;
  aspect: string;
  label: string;
  caption: string;
  accent: string;
  variant: "horizon" | "nodes" | "beams" | "grid" | "rings" | "mesh";
}

const ROW_ONE: GalleryCard[] = [
  {
    id: "r1-1",
    image: "/images/gallery/1.jpg",
    aspect: "376 / 815",
    label: "HACKATHON 01",
    caption: "ETHIndia Squad Finals",
    accent: "#38BDF8",
    variant: "horizon",
  },
  {
    id: "r1-2",
    image: "/images/gallery/4.jpg",
    aspect: "760 / 403",
    label: "WORKSHOP 02",
    caption: "Zero-Knowledge Circuits",
    accent: "#0EA5E9",
    variant: "nodes",
  },
  {
    id: "r1-3",
    image: "/images/gallery/2.jpg",
    aspect: "367 / 544",
    label: "SUMMIT 03",
    caption: "RBU Web3 Symposium",
    accent: "#38BDF8",
    variant: "beams",
  },
  {
    id: "r1-4",
    image: "/images/gallery/7.jpg",
    aspect: "739 / 415",
    label: "RESEARCH 04",
    caption: "Consensus Whitepaper Lab",
    accent: "#22D3EE",
    variant: "rings",
  },
  {
    id: "r1-5",
    image: "/images/gallery/3.jpg",
    aspect: "495 / 619",
    label: "COMMUNITY 05",
    caption: "Campus Builder Meetup",
    accent: "#38BDF8",
    variant: "mesh",
  },
];

const ROW_TWO: GalleryCard[] = [
  {
    id: "r2-1",
    image: "/images/gallery/9.jpg",
    aspect: "640 / 359",
    label: "BUILDATHON 06",
    caption: "48-Hour Protocol Sprint",
    accent: "#0EA5E9",
    variant: "grid",
  },
  {
    id: "r2-2",
    image: "/images/gallery/5.jpg",
    aspect: "494 / 619",
    label: "SECURITY 07",
    caption: "Smart Contract Audit Jam",
    accent: "#38BDF8",
    variant: "mesh",
  },
  {
    id: "r2-3",
    image: "/images/gallery/6.jpg",
    aspect: "250 / 375",
    label: "HARDWARE 08",
    caption: "Campus Validator Node Lab",
    accent: "#22D3EE",
    variant: "nodes",
  },
  {
    id: "r2-4",
    image: "/images/gallery/8.jpg",
    aspect: "365 / 547",
    label: "COHORT 09",
    caption: "Demo Day & Ship Night",
    accent: "#38BDF8",
    variant: "horizon",
  },
  {
    id: "r2-5",
    image: "/images/gallery/10.jpg",
    aspect: "455 / 674",
    label: "FOUNDERS 10",
    caption: "Web3 Builders Showcase",
    accent: "#0EA5E9",
    variant: "beams",
  },
];

function CardVisual({
  variant,
  accent,
}: {
  variant: GalleryCard["variant"];
  accent: string;
}) {
  if (variant === "horizon") {
    return (
      <svg
        viewBox="0 0 400 240"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`hz-${accent}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#18181B" />
            <stop offset="55%" stopColor="#27272A" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill={`url(#hz-${accent})`} />
        <path
          d="M0 155 Q 110 110, 210 148 T 400 132 L 400 240 L 0 240 Z"
          fill={accent}
          fillOpacity="0.18"
        />
        <path
          d="M0 175 Q 130 140, 250 172 T 400 162 L 400 240 L 0 240 Z"
          fill="#FFFFFF"
          fillOpacity="0.08"
        />
        <circle cx="305" cy="72" r="36" fill={accent} fillOpacity="0.22" />
      </svg>
    );
  }

  if (variant === "beams") {
    return (
      <svg
        viewBox="0 0 400 240"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="400" height="240" fill="#111114" />
        {[60, 140, 220, 300].map((x, idx) => (
          <polygon
            key={x}
            points={`${x},0 ${x + 48},0 ${x + 120},240 ${x + 20},240`}
            fill={idx % 2 === 0 ? "#FFFFFF" : accent}
            fillOpacity={idx % 2 === 0 ? 0.08 : 0.16}
          />
        ))}
      </svg>
    );
  }

  if (variant === "nodes") {
    return (
      <svg
        viewBox="0 0 280 240"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="280" height="240" fill="#141418" />
        <g stroke={accent} strokeOpacity="0.45" strokeWidth="1.5">
          <line x1="45" y1="175" x2="115" y2="85" />
          <line x1="115" y1="85" x2="215" y2="125" />
          <line x1="215" y1="125" x2="240" y2="55" />
          <line x1="45" y1="175" x2="170" y2="195" />
          <line x1="170" y1="195" x2="215" y2="125" />
        </g>
        {[
          [45, 175],
          [115, 85],
          [215, 125],
          [240, 55],
          [170, 195],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="5"
            fill={i % 2 === 0 ? "#FFFFFF" : accent}
          />
        ))}
      </svg>
    );
  }

  if (variant === "rings") {
    return (
      <svg
        viewBox="0 0 280 240"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="280" height="240" fill="#101014" />
        {[34, 62, 92, 124].map((r, i) => (
          <circle
            key={r}
            cx="140"
            cy="120"
            r={r}
            fill="none"
            stroke={i % 2 === 0 ? accent : "rgba(255,255,255,0.18)"}
            strokeWidth="1.4"
          />
        ))}
      </svg>
    );
  }

  if (variant === "mesh") {
    return (
      <svg
        viewBox="0 0 420 240"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="420" height="240" fill="#121216" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M0 ${60 + i * 28} Q 140 ${20 + i * 28}, 260 ${72 + i * 24} T 420 ${58 + i * 26}`}
            fill="none"
            stroke={i === 2 ? accent : "rgba(255,255,255,0.22)"}
            strokeWidth={i === 2 ? "2" : "1.2"}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 240"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="280" height="240" fill="#131317" />
      <g stroke="rgba(255,255,255,0.1)" strokeWidth="1">
        {[40, 80, 120, 160, 200, 240].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="240" />
        ))}
        {[40, 80, 120, 160, 200].map((y) => (
          <line key={y} x1="0" y1={y} x2="280" y2={y} />
        ))}
      </g>
      <rect
        x="80"
        y="60"
        width="120"
        height="120"
        rx="12"
        fill={accent}
        fillOpacity="0.18"
        stroke={accent}
        strokeWidth="1.5"
      />
    </svg>
  );
}

function MarqueeCard({ card }: { card: GalleryCard }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      style={{ aspectRatio: card.aspect }}
      className="group/card relative h-[200px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 transition-colors duration-300 hover:border-[#38BDF8]/70 sm:h-[260px]"
    >
      <div className="h-full w-full transition-transform duration-500 ease-out group-hover/card:scale-105">
        {!imgFailed ? (
          <img
            src={card.image}
            alt={card.caption}
            loading="lazy"
            draggable={false}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <CardVisual variant={card.variant} accent={card.accent} />
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3.5 sm:p-4">
        <span className="block truncate font-mono text-[10px] uppercase tracking-[0.16em] text-[#38BDF8]">
          {card.label}
        </span>
        <h3 className="mt-0.5 truncate text-xs font-semibold text-white sm:text-sm">
          {card.caption}
        </h3>
      </div>
    </article>
  );
}

function MarqueeRow({
  cards,
  durationSec,
}: {
  cards: GalleryCard[];
  durationSec: number;
}) {
  // Repeat each base set twice so 50% of the track exceeds ultrawide viewports
  const base = [...cards, ...cards];
  const repeated = [...base, ...base];

  return (
    <div className="group flex overflow-hidden">
      <div
        style={{ animationDuration: `${durationSec}s` }}
        className="mg-track flex shrink-0 items-stretch gap-4 pr-4 group-hover:[animation-play-state:paused]"
      >
        {repeated.map((card, index) => (
          <MarqueeCard key={`${card.id}-${index}`} card={card} />
        ))}
      </div>
    </div>
  );
}

export default function MovingGallerySection() {
  return (
    <section
      id="moving-gallery"
      className="relative z-10 w-full overflow-hidden border-t border-white/10 bg-black py-20 text-white sm:py-28"
    >
      <style>{`
        @keyframes mg-left-to-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0%, 0, 0); }
        }
        .mg-track {
          animation-name: mg-left-to-right;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .mg-track { animation: none; }
        }
      `}</style>

      {/* Header matching reference layout */}
      <div className="mx-auto mb-12 max-w-6xl px-4 sm:mb-16 sm:px-8 lg:px-12">
        <span className="font-mono text-xs tracking-[0.08em] text-white/65">
          [Gallery]
        </span>

        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-xl text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            Moments That Move
            <br />
            the Chapter Forward
          </h2>

          <p className="max-w-xs text-xs leading-relaxed text-white/65 sm:text-sm">
            A visual journey of our commitment to building decentralized systems
            and empowering student builders at RBU.
          </p>
        </div>
      </div>

      {/* Two Left-to-Right Moving Rows */}
      <div className="flex flex-col gap-4">
        <MarqueeRow cards={ROW_ONE} durationSec={64} />
        <MarqueeRow cards={ROW_TWO} durationSec={76} />
      </div>
    </section>
  );
}

