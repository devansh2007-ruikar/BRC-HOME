"use client";

import React from "react";
import { motion } from "framer-motion";
import SplitFlapText from "@/components/SplitFlapText";

const OBJECTIVES = [
  {
    code: "Objective_01",
    title: "Our Mission",
    body: "To build a vibrant ecosystem where students can learn, experiment, and innovate with decentralized technologies. We bridge the gap between academic theory and industry application through hands-on projects and rigorous technical research.",
  },
  {
    code: "Objective_02",
    title: "Our Vision",
    body: "To be the leading student hub for Web3 innovation, producing world-class developers and leaders who will shape the consensus mechanisms, zero-knowledge systems, and protocols of the open internet.",
  },
];

export default function AboutChapterSection() {
  return (
    <section
      id="about-chapter"
      className="relative z-10 w-full border-t border-charcoal/10 bg-paper px-4 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid mask-radial-fade" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Eyebrow */}
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
          {"// CHAPTER ARCHITECTURE"}
        </p>

        {/* Split-Flap Mechanical Display Board */}
        <div className="mt-5 overflow-x-auto pb-2">
          <SplitFlapText
            words={["ABOUT CHAPTER", "RBU PROTOCOL", "OPEN INTERNET"]}
            flipDuration={0.11}
            stagger={0.055}
            cycleDelay={2600}
            charset="alphanumeric"
            flipsPerChar={7}
            order="left"
            align="left"
            tileStyle="board"
            tileColor="#09090B"
            textColor="#F8FAFC"
            glare={0.25}
            depth={0.6}
            tileRadius={8}
            gap={6}
            fontSize="clamp(22px, 3.6vw, 44px)"
            loop
            padTo={13}
            intro
          />
        </div>

        {/* Heading + Lead Statement */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mt-8 max-w-3xl"
        >
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-charcoal sm:text-5xl">
            About The Chapter
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/75 sm:text-xl">
            We are the official student body at RBU dedicated to engineering and
            researching decentralized systems.
          </p>
        </motion.div>

        {/* Objective_01 & Objective_02 Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {OBJECTIVES.map((obj, idx) => (
            <motion.article
              key={obj.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-charcoal/15 bg-white/95 p-7 backdrop-blur-sm transition-colors duration-200 hover:border-electric sm:p-9"
            >
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-charcoal/10 pb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
                    <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                    {obj.code}
                  </span>
                  <span className="rounded bg-[#38BDF8]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-electric">
                    RBU CHAPTER
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-[-0.02em] text-charcoal">
                  {obj.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                  {obj.body}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between pt-4 border-t border-charcoal/10 font-mono text-[11px] text-charcoal/50">
                <span>STATUS: ACTIVE</span>
                <span className="text-electric transition-transform duration-200 group-hover:translate-x-1">
                  0{idx + 1} &rarr;
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Minimal Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-charcoal/10 pt-8 font-mono text-xs text-charcoal/55 sm:flex-row sm:items-center">
          <span>&copy; 2026 BLOCKCHAIN CLUB &middot; RBU CHAPTER</span>
          <span>ENGINEERED FROM FIRST PRINCIPLES</span>
        </footer>
      </div>
    </section>
  );
}

