"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

interface TeamLead {
  id: number;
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
    id: 1,
    name: "Akshay Panpaliya",
    initials: "AP",
    role: "President",
    department: "Chapter Leadership",
    shortBio:
      "Directing overall chapter vision, ecosystem partnerships, and strategic initiatives at Blockchain RBU.",
    fullBio:
      "Leads the Blockchain RBU chapter across technical research, industry partnerships, and flagship campus events. Guides student cohorts from foundational Web3 concepts to shipping production-ready protocols.",
    highlights: ["Chapter Strategy", "Partnerships", "Ecosystem Growth"],
    accent: "#38BDF8",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: 2,
    name: "Yogen Jangle",
    initials: "YJ",
    role: "Vice President",
    department: "Chapter Operations",
    shortBio:
      "Coordinating cross-functional teams, member onboarding, and chapter execution across all tracks.",
    fullBio:
      "Supports chapter governance, mentors domain leads, and ensures smooth execution across weekly workshops, research sprints, and inter-college Web3 collaborations.",
    highlights: ["Team Alignment", "Member Onboarding", "Program Execution"],
    accent: "#0EA5E9",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: 3,
    name: "Yash Dudhabale",
    initials: "YD",
    role: "Event Lead",
    department: "Events & Hackathons",
    shortBio:
      "Organizing campus hackathons, speaker summits, and 48-hour Web3 buildathons.",
    fullBio:
      "Plans and executes Blockchain RBU's flagship summits, buildathons, and hands-on coding jams - coordinating speakers, venues, judging panels, and logistics.",
    highlights: ["Hackathons", "Speaker Summits", "Workshop Logistics"],
    accent: "#38BDF8",
    linkedin: "https://www.linkedin.com/in/yash-dudhabale-33a4b6340/",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: 4,
    name: "Abhinay Nachankar",
    initials: "AN",
    role: "Technical Lead",
    department: "Protocol & Engineering",
    shortBio:
      "Heading smart contract labs, zero-knowledge workshops, and protocol research sessions.",
    fullBio:
      "Oversees the technical curriculum and developer mentorship at Blockchain RBU, covering Solidity, Rust, zero-knowledge circuits, and campus validator node infrastructure.",
    highlights: ["Smart Contracts", "ZK Research", "Protocol Architecture"],
    accent: "#0EA5E9",
    linkedin: "https://www.linkedin.com/in/abhinaynachankar/",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: 5,
    name: "Aryan Nandanwar",
    initials: "AN",
    role: "Web Development Lead",
    department: "Full-Stack & dApps",
    shortBio:
      "Architecting the chapter's web platforms, dApp frontends, and interactive Web3 tooling.",
    fullBio:
      "Leads full-stack web engineering for Blockchain RBU - building Next.js platforms, wallet-connected interfaces, and open-source developer templates for student teams.",
    highlights: ["Next.js & TypeScript", "dApp Frontends", "Open Source"],
    accent: "#38BDF8",
    linkedin: "https://www.linkedin.com/in/aryan-nandanwar",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: 6,
    name: "Samruddhi Sawarkar",
    initials: "SS",
    role: "Publicity and Marketing Lead",
    department: "Outreach & Growth",
    shortBio:
      "Driving campus outreach, partner campaigns, and event visibility across student communities.",
    fullBio:
      "Directs publicity campaigns, campus ambassador outreach, and strategic promotions to bring more student builders and sponsors into the Blockchain RBU ecosystem.",
    highlights: ["Campaign Strategy", "Campus Outreach", "Partner Promotion"],
    accent: "#22D3EE",
    linkedin: "https://www.linkedin.com/in/samruddhi-sawarkar?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: 7,
    name: "Amit R. Kathare",
    initials: "AK",
    role: "Social Media Lead",
    department: "Digital Presence",
    shortBio:
      "Managing chapter social channels, event recaps, and real-time community updates.",
    fullBio:
      "Curates Blockchain RBU's digital presence across Instagram, LinkedIn, and X - sharing hackathon highlights, technical threads, and announcements with the broader Web3 community.",
    highlights: ["Social Strategy", "Event Coverage", "Community Engagement"],
    accent: "#0EA5E9",
    linkedin: "https://www.linkedin.com/in/amitrkathare",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: 8,
    name: "Aryan Patil",
    initials: "AP",
    role: "Creative Lead",
    department: "Creative Direction",
    shortBio:
      "Shaping event themes, motion concepts, and visual storytelling for the chapter.",
    fullBio:
      "Leads creative direction across Blockchain RBU's campaigns, event stage visuals, and media productions - blending technical aesthetics with memorable storytelling.",
    highlights: ["Creative Direction", "Visual Storytelling", "Media Concepts"],
    accent: "#38BDF8",
    linkedin: "https://www.linkedin.com/in/aryan-patil-b088b6250/",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: 9,
    name: "Mahi Bhoyar",
    initials: "MB",
    role: "Design Lead",
    department: "UI/UX & Brand Systems",
    shortBio:
      "Crafting clean UI/UX systems, posters, and architectural brand assets for all initiatives.",
    fullBio:
      "Maintains the visual design system across Blockchain RBU's websites, event graphics, and hackathon pitch decks, ensuring crisp, modern Web3 product experiences.",
    highlights: ["UI/UX Systems", "Brand Identity", "Figma & Prototyping"],
    accent: "#22D3EE",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  {
    id: 10,
    name: "Anish Kabra",
    initials: "AK",
    role: "Content Lead",
    department: "Editorial & Documentation",
    shortBio:
      "Writing technical blogs, whitepaper summaries, and educational Web3 guides.",
    fullBio:
      "Heads editorial and technical writing at Blockchain RBU - producing developer guides, research digests, and clear documentation for workshops and open-source projects.",
    highlights: ["Technical Writing", "Research Digests", "Documentation"],
    accent: "#0EA5E9",
    linkedin: "https://www.linkedin.com/in/anish-kabra-083459273?utm_source=share_via&utm_content=profile&utm_medium=member_android",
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
  const [stage, setStage] = useState<"jpg" | "png" | "fallback">("jpg");
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setStage("jpg");
    setImgLoaded(false);
  }, [lead.id]);

  if (stage !== "fallback") {
    const src = `/leads/${lead.id}.${stage}`;
    return (
      <div className="relative h-full w-full">
        {!imgLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-gradient-to-br from-charcoal/10 via-sky-200/30 to-charcoal/10"
          />
        )}
        <Image
          src={src}
          alt={`${lead.name} - ${lead.role}`}
          fill
          sizes={
            large
              ? "(max-width: 768px) 100vw, 420px"
              : "(max-width: 640px) 100vw, 320px"
          }
          priority={large}
          quality={85}
          onLoad={() => setImgLoaded(true)}
          onError={() => {
            setImgLoaded(false);
            setStage((prev) => (prev === "jpg" ? "png" : "fallback"));
          }}
          className={`object-cover object-center transition-opacity duration-500 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#09090B]">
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
            <h1 className="text-4xl font-bold tracking-[-0.03em] text-charcoal sm:text-6xl">
              Club Team Leads
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-lg">
              The 10 student leads driving leadership, engineering, design, and
              community at Blockchain RBU. Click any card to view their full
              profile.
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
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group flex flex-col overflow-hidden border border-charcoal/15 bg-white text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#38BDF8] hover:shadow-[0_12px_36px_rgba(56,189,248,0.18)] focus-visible:outline-2 focus-visible:outline-electric"
              >
                {/* Portrait Frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-charcoal/10 bg-[#09090B]">
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <LeadPortrait lead={lead} />
                  </div>

                  <span className="absolute left-3.5 top-3.5 max-w-[75%] truncate bg-[#38BDF8] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-black">
                    {lead.role}
                  </span>
                  <span className="absolute right-3.5 top-3.5 border border-white/20 bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white">
                    #{String(lead.id).padStart(2, "0")}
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
            aria-label={`${selectedLead.name} - ${selectedLead.role}`}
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
              <div className="relative aspect-[4/5] w-full shrink-0 border-b border-charcoal/15 bg-[#09090B] md:aspect-[4/5] md:w-5/12 md:border-b-0 md:border-r">
                <LeadPortrait lead={selectedLead} large />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 border border-[#38BDF8]/60 bg-black/85 px-4 py-2.5 backdrop-blur-sm">
                  <span className="truncate font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
                    {selectedLead.role}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-white/65">
                    #{String(selectedLead.id).padStart(2, "0")}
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
