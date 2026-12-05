"use client";

import React, { useEffect, useRef } from "react";

interface ScrollWipeSectionProps {
  onInvertChange: (inverted: boolean) => void;
}

const STATEMENT_LINES = [
  "From cryptographic hashes",
  "to autonomous protocols,",
  "we architect the open web",
];

const STATEMENT_NOTE =
  "Quiet systems that take the repeat work off your desk and keep the judgement calls with you.";

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const outCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function ScrollWipeSection({
  onInvertChange,
}: ScrollWipeSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const leftBeamRef = useRef<HTMLDivElement>(null);
  const rightBeamRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);
  const onInvertRef = useRef(onInvertChange);
  onInvertRef.current = onInvertChange;

  useEffect(() => {
    const track = trackRef.current;
    const sheet = sheetRef.current;
    const leftBeam = leftBeamRef.current;
    const rightBeam = rightBeamRef.current;
    const copy = copyRef.current;
    const note = noteRef.current;
    if (!track || !sheet || !leftBeam || !rightBeam || !copy || !note) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = Array.from(copy.querySelectorAll<HTMLElement>(".psx-wipe-line"));

    let pSmooth = 0;
    let last = performance.now();
    let raf = 0;
    let first = true;
    let inverted = false;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const rect = track.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const pT = span > 0 ? clamp01(-rect.top / span) : 0;

      pSmooth =
        reduce || first
          ? pT
          : pSmooth + (pT - pSmooth) * Math.min(1, dt * 6.5);
      if (Math.abs(pT - pSmooth) < 0.00002) pSmooth = pT;
      const p = pSmooth;

      const wipe = 1 - Math.pow(1 - seg(p, 0.01, 0.24), 2);
      const hole = smooth(seg(p, 0.7, 0.96));
      const sheetOn = wipe > 0 && hole < 1;

      sheet.style.visibility = sheetOn ? "visible" : "hidden";

      if (sheetOn) {
        sheet.style.transform = `translate3d(0,${((1 - wipe) * 100).toFixed(2)}%,0)`;
        const rad = ((1 - wipe) * 50).toFixed(1);
        const rv = ((1 - wipe) * 22).toFixed(1);
        sheet.style.borderRadius = `${rad}% ${rad}% 0 0 / ${rv}vh ${rv}vh 0 0`;

        if (hole > 0) {
          const l = (50 - hole * 50).toFixed(2);
          const r = (50 + hole * 50).toFixed(2);
          sheet.style.clipPath = `polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${l}% 0,${r}% 0,${r}% 100%,${l}% 100%,${l}% 0)`;

          const beamAlpha = Math.sin(Math.PI * hole);
          const beamVis = beamAlpha > 0.01 ? "visible" : "hidden";
          leftBeam.style.visibility = beamVis;
          rightBeam.style.visibility = beamVis;
          leftBeam.style.opacity = beamAlpha.toFixed(3);
          rightBeam.style.opacity = beamAlpha.toFixed(3);
          leftBeam.style.left = `${l}%`;
          rightBeam.style.left = `${r}%`;
        } else {
          sheet.style.clipPath = "none";
          leftBeam.style.visibility = "hidden";
          rightBeam.style.visibility = "hidden";
        }

        for (let i = 0; i < lines.length; i++) {
          const t = outCubic(seg(p, 0.22 + i * 0.07, 0.36 + i * 0.07));
          lines[i].style.clipPath = `inset(0 ${((1 - t) * 100).toFixed(1)}% 0 0)`;
        }

        const noteAlpha = seg(p, 0.44, 0.54);
        note.style.opacity = noteAlpha < 0.004 ? "0" : noteAlpha.toFixed(3);

        const copyAlpha = 1 - seg(p, 0.64, 0.74);
        copy.style.opacity = copyAlpha < 0.004 ? "0" : copyAlpha.toFixed(3);
      } else {
        leftBeam.style.visibility = "hidden";
        rightBeam.style.visibility = "hidden";
      }

      const nextInverted = wipe > 0.93 && hole < 0.62;
      if (nextInverted !== inverted) {
        inverted = nextInverted;
        onInvertRef.current(inverted);
      }

      first = false;
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      onInvertRef.current(false);
    };
  }, []);

  return (
    <section
      id="wipe-section"
      ref={trackRef}
      aria-label="Scroll-driven inverted wipe reveal"
      className="pointer-events-none relative z-20 -mt-[100vh] h-[280vh]"
    >
      <style>{`
        @keyframes psx-wipe-spin {
          0%, 100% { transform: translateY(-50%) translate3d(0, 0, 0) scale(1); }
          50% { transform: translateY(-50%) translate3d(0, -10px, 0) scale(1.018); }
        }
        .psx-wipe-dots {
          background-image: radial-gradient(circle, rgba(255, 255, 255, 0.22) 1px, transparent 1.5px);
          background-size: 120px 120px;
          background-position: 60px 60px;
        }
        .psx-wipe-tri {
          animation: psx-wipe-spin 6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .psx-wipe-tri { animation: none; }
        }
      `}</style>

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Inverted wipe sheet extracted from PrismHeroScrollShowcase */}
        <div
          ref={sheetRef}
          style={{
            visibility: "hidden",
            transform: "translate3d(0, 100%, 0)",
          }}
          className="pointer-events-auto absolute inset-0 overflow-hidden bg-black text-white will-change-[transform,clip-path]"
        >
          {/* Radial dot field */}
          <div className="psx-wipe-dots pointer-events-none absolute inset-0" />

          {/* Spinning 5-cube geometric rosette (light blue / cyan gradient) */}
          <svg
            className="psx-wipe-tri pointer-events-none absolute right-[8%] top-1/2 w-[min(44vw,560px)] opacity-80 max-md:right-[-8%] max-md:w-[76vw] max-md:opacity-55"
            viewBox="0 0 200 200"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="cube-rosette-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
            </defs>
            <g
              fill="none"
              stroke="url(#cube-rosette-grad)"
              strokeWidth="2.4"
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

          {/* Kinetic statement lines + monospace note */}
          <div
            ref={copyRef}
            className="absolute left-[clamp(20px,16vw,260px)] top-1/2 flex max-w-[min(calc(100%-40px),760px)] -translate-y-1/2 flex-col gap-2.5 max-md:left-5"
          >
            {STATEMENT_LINES.map((line) => (
              <span
                key={line}
                style={{ clipPath: "inset(0 100% 0 0)" }}
                className="psx-wipe-line block w-fit bg-[#38BDF8] px-[0.28em] pt-[0.12em] pb-[0.16em] text-[clamp(24px,4.6vw,64px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-black"
              >
                {line}
              </span>
            ))}
            <p
              ref={noteRef}
              style={{ opacity: 0 }}
              className="mt-4 max-w-[44ch] font-mono text-xs leading-[1.6] text-white/70"
            >
              {STATEMENT_NOTE}
            </p>
          </div>
        </div>

        {/* Small shiny light-blue/white seam beams on the splitting curtain edges */}
        <div
          ref={leftBeamRef}
          style={{
            visibility: "hidden",
            opacity: 0,
            background:
              "linear-gradient(to bottom, transparent 0%, #38BDF8 20%, #FFFFFF 50%, #38BDF8 80%, transparent 100%)",
            boxShadow:
              "0 0 18px 2px rgba(56, 189, 248, 0.8), 0 0 38px 6px rgba(14, 165, 233, 0.35)",
          }}
          className="pointer-events-none absolute inset-y-0 z-30 w-[2px] -translate-x-1/2"
          aria-hidden="true"
        />
        <div
          ref={rightBeamRef}
          style={{
            visibility: "hidden",
            opacity: 0,
            background:
              "linear-gradient(to bottom, transparent 0%, #38BDF8 20%, #FFFFFF 50%, #38BDF8 80%, transparent 100%)",
            boxShadow:
              "0 0 18px 2px rgba(56, 189, 248, 0.8), 0 0 38px 6px rgba(14, 165, 233, 0.35)",
          }}
          className="pointer-events-none absolute inset-y-0 z-30 w-[2px] -translate-x-1/2"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
