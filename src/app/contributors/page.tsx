"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

interface TeamLead {
  id: string;
  name: string;
  initials: string;
  role: string;
  department: string;
  shortBio: string;
  fullBio: string;
  highlights: string[];
  accent: string;
  linkedin: string;
  github: string;
  instagram: string;
}

const TEAM_LEADS: TeamLead[] = [
  {
    id: "01",
    name: "Devansh",
    initials: "DV",
    role: "President",
    department: "Leadership & Architecture",
    shortBio:
      "Directing chapter strategy, ecosystem partnerships, and full-stack Web3 engineering initiatives at RBU.",
    fullBio:
      "Leads the Blockchain RBU chapter across technical research, industry partnerships, and flagship campus hackathons. Architects open-source club infrastructure and mentors student teams taking decentralized prototypes from whitepaper to mainnet.",
    highlights: ["Protocol Strategy", "Full-Stack Web3", "Ecosystem Grants"],
    accent: "#38BDF8",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: "02",
    name: "Aarav Sharma",
    initials: "AS",
    role: "Tech Lead",
    department: "Systems & Zero-Knowledge",
    shortBio:
      "Leading weekly engineering jams, ZK-circuit labs, and campus validator node infrastructure.",
    fullBio:
      "Oversees the technical curriculum and hands-on developer workshops at Blockchain RBU. Focuses on zero-knowledge proofs, rollup architectures, and helping student builders ship production-grade Rust and TypeScript tooling.",
    highlights: ["ZK Circuits", "Rust & TypeScript", "Node Infrastructure"],
    accent: "#0EA5E9",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: "03",
    name: "Ananya Deshmukh",
    initials: "AD",
    role: "Smart Contract Lead",
    department: "Solidity & Security",
    shortBio:
      "Running Solidity audit sprints, Foundry fuzzing workshops, and EVM protocol reviews.",
    fullBio:
      "Heads smart contract engineering and security research within the chapter. Organizes capture-the-flag security challenges, teaches gas-efficient Solidity patterns, and leads peer code reviews before hackathon submissions.",
    highlights: ["Solidity & EVM", "Foundry Fuzzing", "Security Audits"],
    accent: "#38BDF8",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: "04",
    name: "Ishita Verma",
    initials: "IV",
    role: "Design Lead",
    department: "Product & Visual Systems",
    shortBio:
      "Crafting Web3 product interfaces, design systems, and the chapter's visual identity.",
    fullBio:
      "Shapes the visual language and user experience across every Blockchain RBU product and event. Partners closely with engineering squads during hackathons to turn complex cryptographic workflows into intuitive interfaces.",
    highlights: ["Design Systems", "Web3 UX", "Motion & Brand"],
    accent: "#22D3EE",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: "05",
    name: "Rohan Kulkarni",
    initials: "RK",
    role: "Operations Lead",
    department: "Events & Logistics",
    shortBio:
      "Coordinating 48-hour buildathons, campus lab access, and global conference delegations.",
    fullBio:
      "Manages chapter operations, hardware lab scheduling, and logistics for large-scale technical summits and buildathons. Ensures every workshop and hackathon squad has the infrastructure, mentors, and resources to ship.",
    highlights: ["Hackathon Ops", "Hardware Lab", "Sponsor Relations"],
    accent: "#0EA5E9",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: "06",
    name: "Kabir Patel",
    initials: "KP",
    role: "Community Lead",
    department: "Growth & Partnerships",
    shortBio:
      "Connecting student builders with founders, alumni mentors, and global Web3 ecosystems.",
    fullBio:
      "Builds and nurtures the student developer community at RBU. Onboards new cohorts, coordinates speaker sessions with protocol founders, and connects active contributors to internships, bounties, and global conferences.",
    highlights: ["Builder Onboarding", "Founder Talks", "Alumni Network"],
    accent: "#38BDF8",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
];

function LeadPortrait({
  lead,
  large = false,
}: {
  lead: TeamLead;
  large?: boolean;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#09090B]">
      {/* Architectural grid + subtle light-blue radial accent */}
      <svg
        viewBox="0 0 320 360"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="320" height="360" fill="#09090B" />
        <g stroke="rgba(255,255,255,0.07)" strokeWidth="1">
          {[40, 80, 120, 160, 200, 240, 280].map((x) => (
            <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="360" />
          ))}
          {[40, 80, 120, 160, 200, 240, 280, 320].map((y) => (
            <line key={`hy-${y}`} x1="0" y1={y} x2="320" y2={y} />
          ))}
        </g>
        <circle cx="160" cy="145" r="88" fill={lead.accent} fillOpacity="0.12" />
        <circle
          cx="160"
          cy="145"
          r="64"
          fill="none"
          stroke={lead.accent}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        {/* Clean minimalist silhouette */}
        <circle
          cx="160"
          cy="126"
          r="30"
          fill="#18181B"
          stroke={lead.accent}
          strokeWidth="1.8"
        />
        <path
          d="M96 244 C96 200, 124 180, 160 180 C196 180, 224 200, 224 244"
          fill="#18181B"
          stroke={lead.accent}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Initials watermark */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center font-mono font-bold tracking-widest text-white/15 ${
          large ? "text-5xl" : "text-3xl"
        }`}
      >
        {lead.initials}
      </div>
    </div>
  );
}

export default function ContributorsPage() {
  const [selectedLead, setSelectedLead] = useState<TeamLead | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLead(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="min-h-screen w-full bg-paper text-charcoal">
      <Navbar inverted={false} />

      <section className="relative w-full bg-paper px-4 pt-32 pb-24 sm:px-8 lg:px-12">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid mask-radial-fade" />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Header */}
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
              {"// CHAPTER CONTRIBUTORS"}
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-charcoal sm:text-6xl">
              Club Team Leads
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-lg">
              The core student leads driving protocol research, smart contract
              engineering, design, and community at Blockchain RBU. Click any
              card to view their full profile.
            </p>
          </div>

          {/* Sharp-Edged Team Leads Card Grid */}
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_LEADS.map((lead, idx) => (
              <motion.button
                key={lead.id}
                type="button"
                onClick={() => setSelectedLead(lead)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group flex flex-col overflow-hidden border border-charcoal/15 bg-white text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#38BDF8] hover:shadow-[0_12px_36px_rgba(56,189,248,0.18)] focus-visible:outline-2 focus-visible:outline-electric"
              >
                {/* Portrait Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-charcoal/10">
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <LeadPortrait lead={lead} />
                  </div>

                  <span className="absolute left-3.5 top-3.5 bg-[#38BDF8] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-black">
                    {lead.role}
                  </span>
                  <span className="absolute right-3.5 top-3.5 border border-white/20 bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white">
                    #{lead.id}
                  </span>
                </div>

                {/* Card Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="text-xl font-bold tracking-[-0.02em] text-charcoal">
                      {lead.name}
                    </h2>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-electric">
                      {lead.department}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                      {lead.shortBio}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-charcoal/10 pt-4 font-mono text-xs text-charcoal/60">
                    <span>View Profile</span>
                    <span className="text-electric transition-transform duration-200 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Expandable Lead Modal */}
      <AnimatePresence>
        {selectedLead && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLead(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedLead.name} — ${selectedLead.role}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-y-auto border border-[#38BDF8]/50 bg-white text-charcoal shadow-[0_24px_80px_rgba(0,0,0,0.45)] md:flex-row md:overflow-hidden"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-20 inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-charcoal/15 bg-white/90 px-3 font-mono text-xs font-semibold text-charcoal backdrop-blur-sm transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white"
              >
                ESC &times;
              </button>

              {/* Left Side: Large Crisp Portrait + Role Accent Tag */}
              <div className="relative aspect-[4/3] w-full shrink-0 border-b border-charcoal/15 md:aspect-auto md:w-5/12 md:border-b-0 md:border-r">
                <LeadPortrait lead={selectedLead} large />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between border border-[#38BDF8]/60 bg-black/85 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
                    {selectedLead.role}
                  </span>
                  <span className="font-mono text-[11px] text-white/65">
                    #{selectedLead.id}
                  </span>
                </div>
              </div>

              {/* Right Side: Full Bio + Social Icon Buttons */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 md:p-10">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-electric">
                    {selectedLead.department}
                  </span>
                  <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-charcoal sm:text-4xl">
                    {selectedLead.name}
                  </h2>

                  <p className="mt-5 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                    {selectedLead.fullBio}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {selectedLead.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="border border-charcoal/15 bg-[#E0F2FE]/60 px-3 py-1 font-mono text-[11px] font-medium text-charcoal"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Social Links (LinkedIn, GitHub, Instagram) */}
                <div className="mt-8 border-t border-charcoal/10 pt-6">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal/55">
                    Connect
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={selectedLead.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${selectedLead.name} on LinkedIn`}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-charcoal/20 bg-white px-4 py-2 font-mono text-xs font-medium text-charcoal transition-colors hover:border-[#38BDF8] hover:bg-[#E0F2FE]/50"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                      <span>LinkedIn</span>
                    </a>

                    <a
                      href={selectedLead.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${selectedLead.name} on GitHub`}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-charcoal/20 bg-white px-4 py-2 font-mono text-xs font-medium text-charcoal transition-colors hover:border-[#38BDF8] hover:bg-[#E0F2FE]/50"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                      <span>GitHub</span>
                    </a>

                    <a
                      href={selectedLead.instagram}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${selectedLead.name} on Instagram`}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-charcoal/20 bg-white px-4 py-2 font-mono text-xs font-medium text-charcoal transition-colors hover:border-[#38BDF8] hover:bg-[#E0F2FE]/50"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <FooterSection />
    </main>
  );
}
