"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";

const VERT_UV = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const FRAG_WORD = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uMap;
uniform vec3 uColor;
uniform float uOpacity, uAspect, uCols, uTime;
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
void main(){
  vec2 g = vUv * vec2(uCols, uCols / uAspect);
  vec2 id = floor(g);
  vec2 f = fract(g);
  vec2 fw = fwidth(g);
  vec2 cut = smoothstep(vec2(0.0), fw * 1.5 + 0.012, min(f, 1.0 - f));
  float gap = cut.x * cut.y;
  float phase = hash(id + 11.7) * 6.28318;
  float speed = 0.9 + 0.8 * hash(id + 2.3);
  float shimmer = 0.86 + 0.14 * sin(uTime * speed + phase);
  vec2 micro = (vec2(hash(id), hash(id + 3.0)) - 0.5) * 0.005 * (0.65 + 0.35 * sin(uTime * 1.2 + phase));
  vec2 uv = vUv + micro;
  float a = texture2D(uMap, uv).a;
  float shade = 0.72 + 0.28 * hash(id + 7.0);
  float drop = hash(id + 5.0) < 0.07 ? 0.25 : 1.0;
  gl_FragColor = vec4(uColor, a * uOpacity * shade * shimmer * mix(0.55, 1.0, gap) * drop);
}`;

function drawWord(canvas: HTMLCanvasElement, text: string, font: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width: w, height: h } = canvas;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "middle";
  const word = text.toUpperCase();
  let size = h * 0.92;
  ctx.font = `800 ${size}px ${font}`;
  const m = ctx.measureText(word).width;
  if (m > w * 0.94) size *= (w * 0.94) / m;
  ctx.font = `800 ${size}px ${font}`;
  ctx.textAlign = "center";
  ctx.fillText(word, w / 2, h * 0.53);
}

function FooterMosaicTitle() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 8);

    const wordCanvas = document.createElement("canvas");
    wordCanvas.width = 2400;
    wordCanvas.height = 420;
    const fontFamily =
      '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    drawWord(wordCanvas, "BLOCKCHAIN RBU", fontFamily);

    const wordTex = new THREE.CanvasTexture(wordCanvas);
    wordTex.anisotropy = 4;

    const wordMat = new THREE.ShaderMaterial({
      vertexShader: VERT_UV,
      fragmentShader: FRAG_WORD,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: wordTex },
        uColor: { value: new THREE.Color("#38BDF8") },
        uOpacity: { value: 0.92 },
        uAspect: { value: 2400 / 420 },
        uCols: { value: 28 },
        uTime: { value: 0 },
      },
    });

    const wordGeo = new THREE.PlaneGeometry(1, 1);
    const wordMesh = new THREE.Mesh(wordGeo, wordMat);
    wordMesh.position.set(0, 0, -1.2);
    scene.add(wordMesh);

    let visible = true;
    let dead = false;

    const resize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.25 : 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      const tan = Math.tan(THREE.MathUtils.degToRad(19));
      const heroW = 2 * tan * 9.2 * aspect * (aspect < 1 ? 0.94 : 1.0);
      wordMesh.scale.set(heroW, heroW / (2400 / 420), 1);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "200px" }
    );
    io.observe(stage);

    document.fonts?.ready
      .then(() => {
        if (dead) return;
        drawWord(wordCanvas, "BLOCKCHAIN RBU", fontFamily);
        wordTex.needsUpdate = true;
      })
      .catch(() => {});

    let raf = 0;
    let last = performance.now();
    let time = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      time += dt;
      wordMat.uniforms.uTime.value = reduce ? 0 : time;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wordTex.dispose();
      wordMat.dispose();
      wordGeo.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative h-[20vw] min-h-[84px] max-h-[240px] w-full overflow-hidden border-t border-white/10"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 block h-full w-full"
        aria-label="BLOCKCHAIN RBU"
      />
    </div>
  );
}

const BITCOIN_CHAIN_LOGOS: LogoItem[] = [
  {
    title: "Bitcoin",
    hoverColor: "#F7931A",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="16" cy="16" r="14" />
        <path
          d="M13.5 9.5v13M16.5 9.5v13M11.5 11.5h5.8c2.2 0 3.7 1.1 3.7 2.8 0 1.4-1 2.3-2.5 2.6 1.8.3 2.9 1.4 2.9 3 0 1.9-1.6 3.1-4 3.1h-5.9M13.5 16.8h4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Lightning",
    hoverColor: "#38BDF8",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="currentColor">
        <path d="M17.5 3L7 17.5h7.5L12.5 29L25 14.5h-7.5L17.5 3Z" />
      </svg>
    ),
  },
  {
    title: "Taproot",
    hoverColor: "#0EA5E9",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="16,4 27,10.5 27,21.5 16,28 5,21.5 5,10.5" />
        <circle cx="16" cy="16" r="4" />
      </svg>
    ),
  },
  {
    title: "Satoshi",
    hoverColor: "#F7931A",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M16 5v22M9 11h14M9 16h14M9 21h14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "SegWit",
    hoverColor: "#38BDF8",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="7" width="9" height="18" rx="2" />
        <rect x="18" y="7" width="9" height="18" rx="2" />
      </svg>
    ),
  },
  {
    title: "Bitcoin Core",
    hoverColor: "#F7931A",
    node: (
      <svg viewBox="0 0 32 32" className="h-[1em] w-[1em]" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="16" cy="16" r="13" strokeDasharray="4 3" />
        <path
          d="M14 10.5v11M16.5 10.5v11M12 12.2h4.8c1.8 0 3 .9 3 2.3 0 1.1-.8 1.9-2 2.1 1.5.3 2.4 1.2 2.4 2.5 0 1.6-1.3 2.6-3.3 2.6H12M14 16.6h3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const PLATFORM_LINKS = [
  { label: "Home", href: "https://blockchain-rbu-website.vercel.app/" },
  { label: "About Us", href: "https://blockchain-rbu-website.vercel.app/#about" },
  { label: "Perks", href: "https://blockchain-rbu-website.vercel.app/#perks" },
  { label: "Events", href: "https://blockchain-rbu-website.vercel.app/#events" },
  { label: "Resources", href: "https://blockchain-rbu-website.vercel.app/resources" },
];

export default function FooterSection() {
  return (
    <footer
      id="footer"
      className="relative z-10 w-full border-t border-charcoal/15 bg-black text-white"
    >
      {/* Top Bitcoin Logo Chain */}
      <div className="border-b border-white/10 bg-black py-4">
        <LogoLoop
          logos={BITCOIN_CHAIN_LOGOS}
          speed={85}
          direction="left"
          logoHeight={24}
          gap={52}
          hoverSpeed={0}
          scaleOnHover
          labels="inline"
          muted={0.4}
          ariaLabel="Bitcoin protocol chain top"
        />
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <h2 className="text-lg font-bold tracking-[0.12em] text-white uppercase">
              BLOCKCHAIN RBU
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              The premier student-led Web3 community. Building the decentralized
              future, one block at a time.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Blockchain RBU on Instagram"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white/85 transition-colors duration-150 hover:border-[#38BDF8] hover:bg-[#38BDF8]/10 hover:text-[#38BDF8]"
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

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Blockchain RBU on LinkedIn"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white/85 transition-colors duration-150 hover:border-[#38BDF8] hover:bg-[#38BDF8]/10 hover:text-[#38BDF8]"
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
            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-white/70 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
              Contact
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/70">
              <p>
                <a
                  href="mailto:contact@blockchainrbu.in"
                  className="text-white transition-colors duration-150 hover:text-[#38BDF8]"
                >
                  contact@blockchainrbu.in
                </a>
              </p>
              <address className="not-italic leading-relaxed text-white/65">
                RCOEM Campus,
                <br />
                Nagpur, Maharashtra,
                <br />
                India - 440013
              </address>
            </div>
          </div>
        </div>

        {/* Copyright & Social Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 font-mono text-xs text-white/55 sm:flex-row sm:items-center">
          <span>&copy; 2026 Blockchain RBU. Open Source Protocol.</span>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Blockchain RBU on Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors duration-150 hover:border-[#38BDF8] hover:text-[#38BDF8]"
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
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Blockchain RBU on LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors duration-150 hover:border-[#38BDF8] hover:text-[#38BDF8]"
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
              </a>
            </div>

            <span>
              Made with <span className="text-[#38BDF8]">&hearts;</span> by DEVANSH
            </span>
          </div>
        </div>
      </div>

      {/* Large BLOCKCHAIN RBU Mosaic Title */}
      <FooterMosaicTitle />

      {/* Bottom Bitcoin Logo Chain */}
      <div className="border-t border-white/10 bg-black py-4">
        <LogoLoop
          logos={BITCOIN_CHAIN_LOGOS}
          speed={85}
          direction="right"
          logoHeight={24}
          gap={52}
          hoverSpeed={0}
          scaleOnHover
          labels="inline"
          muted={0.4}
          ariaLabel="Bitcoin protocol chain bottom"
        />
      </div>
    </footer>
  );
}

