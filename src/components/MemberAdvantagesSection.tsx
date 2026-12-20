"use client";

import React from "react";
import { motion } from "framer-motion";
import CryptoLogoBar from "@/components/CryptoLogoBar";

const ADVANTAGES = [
  {
    index: "1",
    title: "Hands-on Workshops",
    description:
      "Don't just watch tutorials. Build real dApps, Smart Contracts, and NFT marketplaces in our weekly coding jams.",
  },
  {
    index: "2",
    title: "Elite Network",
    description:
      "Connect with founders, VCs, and senior developers. Our alumni work at top protocols like Polygon and Solana.",
  },
  {
    index: "3",
    title: "Hackathon Squads",
    description:
      "Never hack alone. We form balanced teams (Dev + Design + Pitch) to dominate global Web3 hackathons.",
  },
  {
    index: "4",
    title: "Industry Connections",
    description:
      "Interact with blockchain developers, Web3 enthusiasts, and experienced mentors. Get insights into real-world projects, emerging technologies, and career opportunities in the Web3 ecosystem.",
  },
  {
    index: "5",
    title: "Dev Infrastructure",
    description:
      "Access our private RPC nodes and cloud credits. Build your startup idea without worrying about AWS bills.",
  },
  {
    index: "6",
    title: "Innovation & Research",
    description:
      "Explore emerging blockchain technologies, experiment with new protocols, and turn innovative ideas into practical projects through collaborative research and development.",
  },
];

export default function MemberAdvantagesSection() {
  return (
    <section
      id="member-advantages"
      className="relative z-10 w-full border-t border-charcoal/10 bg-paper pb-16 sm:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid mask-radial-fade" />

      <CryptoLogoBar direction="left" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 sm:px-8 sm:pt-20 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >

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

