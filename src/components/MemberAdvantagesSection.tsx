"use client";

import React from "react";
import { motion } from "framer-motion";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";

const ECOSYSTEM_LOGOS: LogoItem[] = [
  {
    title: "Bitcoin",
    hoverColor: "#F7931A",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="16" cy="16" r="14" />
        <path d="M13.5 9.5v13M16.5 9.5v13M11.5 11.5h5.8c2.2 0 3.7 1.1 3.7 2.8 0 1.4-1 2.3-2.5 2.6 1.8.3 2.9 1.4 2.9 3 0 1.9-1.6 3.1-4 3.1h-5.9M13.5 16.8h4.2" strokeLinecap="round" strokeLinejoin="round" />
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
];

const ADVANTAGES = [
  {
    index: "01",
    title: "Hands-on Workshops",
    description:
      "Don't just watch tutorials. Build real dApps, Smart Contracts, and NFT marketplaces in our weekly coding jams.",
  },
  {
    index: "02",
    title: "Elite Network",
    description:
      "Connect with founders, VCs, and senior developers. Our alumni work at top protocols like Polygon and Solana.",
  },
  {
    index: "03",
    title: "Hackathon Squads",
    description:
      "Never hack alone. We form balanced teams (Dev + Design + Pitch) to dominate global Web3 hackathons.",
  },
  {
    index: "04",
    title: "Global Access",
    description:
      "Get free tickets to major crypto conferences (Token2049, ETHIndia) through our partnership program.",
  },
  {
    index: "05",
    title: "Dev Infrastructure",
    description:
      "Access our private RPC nodes and cloud credits. Build your startup idea without worrying about AWS bills.",
  },
  {
    index: "06",
    title: "Hardware Access",
    description:
      "Experiment with Ledger hardware wallets and Raspberry Pi nodes available in our campus lab.",
  },
];

export default function MemberAdvantagesSection() {
  return (
    <section
      id="member-advantages"
      className="relative z-10 w-full border-t border-charcoal/10 bg-paper pb-16 sm:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid mask-radial-fade" />

      {/* Logo Chain Between About & Perks */}
      <div className="relative z-10 border-b border-charcoal/10 bg-white/85 py-3.5 backdrop-blur-sm sm:py-4">
        <LogoLoop
          logos={ECOSYSTEM_LOGOS}
          speed={85}
          direction="left"
          logoHeight={22}
          gap={36}
          hoverSpeed={0}
          scaleOnHover
          labels="inline"
          muted={0.45}
          ariaLabel="Web3 protocols and ecosystems"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 sm:px-8 sm:pt-20 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
            {"// MEMBER ADVANTAGES"}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-charcoal sm:text-5xl">
            Why Join The Chapter?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/75 sm:text-lg">
            We provide the unfair advantage you need to break into the Web3
            industry.
          </p>
        </motion.div>

        {/* 6 Advantage Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
              className="group flex flex-col justify-between rounded-xl border border-charcoal/15 bg-white/95 p-7 backdrop-blur-sm transition-colors duration-200 hover:border-electric"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded bg-[#38BDF8] px-2.5 py-0.5 font-mono text-xs font-semibold text-black">
                    {item.index}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-charcoal/15 transition-colors duration-200 group-hover:bg-electric" />
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 h-px w-full bg-charcoal/10 transition-colors duration-200 group-hover:bg-electric/45" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

