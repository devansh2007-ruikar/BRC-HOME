"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import SplitFlapText from "@/components/SplitFlapText";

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

function AboutMosaicWord() {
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
    wordCanvas.height = 520;
    const fontFamily =
      '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    drawWord(wordCanvas, "ABOUT OUR CLUB", fontFamily);

    const wordTex = new THREE.CanvasTexture(wordCanvas);
    wordTex.anisotropy = 4;

    const wordMat = new THREE.ShaderMaterial({
      vertexShader: VERT_UV,
      fragmentShader: FRAG_WORD,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: wordTex },
        uColor: { value: new THREE.Color("#09090B") },
        uOpacity: { value: 1 },
        uAspect: { value: 2400 / 520 },
        uCols: { value: 26 },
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
      wordMesh.scale.set(heroW, heroW / (2400 / 520), 1);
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
        drawWord(wordCanvas, "ABOUT OUR CLUB", fontFamily);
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
      className="relative flex h-[54vh] min-h-[320px] w-full items-center justify-center overflow-hidden sm:h-screen"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 block h-full w-full"
        aria-label="ABOUT OUR CLUB"
      />
    </div>
  );
}

export default function AboutClubScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [joinClosed, setJoinClosed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.2"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Smoothly transition background from #FFFFFF -> rich Light Blue (#BAE6FD)
  const bgColor = useTransform(smoothProgress, [0, 1], ["#FFFFFF", "#BAE6FD"]);

  return (
    <motion.section
      id="about-chapter"
      ref={sectionRef}
      style={{ backgroundColor: bgColor }}
      className="relative z-10 w-full border-t border-charcoal/10"
    >
      {/* Persistent architectural grid + subtle #38BDF8 sky glow */}
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid-transparent mask-radial-fade" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-gradient-to-b from-[#38BDF8]/25 via-[#7DD3FC]/15 to-transparent" />

      {/* 1. Full-Screen "ABOUT OUR CLUB" Mosaic Title */}
      <div id="about-reveal" className="relative z-10">
        <AboutMosaicWord />
      </div>

      {/* 2. Scroll-Down Club Story & Intro */}
      <div
        id="about-story"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-16 px-4 pb-24 pt-6 sm:px-8 lg:px-12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
          {"// CHAPTER ARCHITECTURE"}
        </p>

        {/* Mechanical Split-Flap Board */}
        <div className="mt-5 max-w-full overflow-hidden pb-2">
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
            tileRadius={6}
            gap="clamp(2px, 0.7vw, 6px)"
            fontSize="clamp(15px, 3.8vw, 44px)"
            loop
            padTo={13}
            intro
          />
        </div>

        {/* Subheading & Club Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-8 max-w-3xl"
        >
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-charcoal sm:text-4xl lg:text-5xl">
            Beyond the Hype: Where Student Builders Architect the Decentralized
            Web
          </h2>
          <p className="mt-5 text-base leading-relaxed text-charcoal/80 sm:text-lg">
            We are the official student body at RBU dedicated to engineering and
            researching decentralized systems—uniting weekly technical
            workshops, protocol reading groups, and 48-hour hackathon sprints.
          </p>
        </motion.div>

        {/* Objective_01 & Objective_02 */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {OBJECTIVES.map((obj, idx) => (
            <motion.article
              key={obj.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="group flex flex-col justify-between rounded-xl border border-charcoal/15 bg-white/90 p-7 backdrop-blur-sm transition-colors duration-200 hover:border-electric sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-charcoal/10 pb-3.5">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
                    <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                    {obj.code}
                  </span>
                  <span className="rounded bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-electric">
                    RBU CHAPTER
                  </span>
                </div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-charcoal">
                  {obj.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                  {obj.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Join Button at bottom of About Chapter */}
        <div className="mt-12 flex flex-col items-start gap-3">
          <button
            type="button"
            onClick={() => setJoinClosed(true)}
            className={`inline-flex min-h-[48px] items-center gap-3 rounded-full border px-7 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
              joinClosed
                ? "border-charcoal/25 bg-white/80 text-charcoal/65 cursor-default"
                : "border-charcoal bg-charcoal text-white hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-black"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                joinClosed ? "bg-charcoal/40" : "bg-[#38BDF8]"
              }`}
              aria-hidden="true"
            />
            <span>{joinClosed ? "Closed" : "Join Chapter"}</span>
          </button>

          {joinClosed && (
            <p className="font-mono text-xs text-charcoal/70">
              Registrations are currently closed. Stay tuned for the next cohort.
            </p>
          )}
        </div>
      </div>
    </motion.section>
  );
}

