"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const VERT_SCREEN = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const VERT_UV = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const FRAG_BACKDROP = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec3 uBg, uGlow, uAccent, uInk;
uniform float uTime, uAspect, uLit, uGrid;
uniform vec2 uOffset;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec2 g = p * 9.0 + uOffset;
  vec2 id = floor(g);
  vec2 f = fract(g);
  vec2 fw = fwidth(g);
  vec2 l = 1.0 - smoothstep(vec2(0.0), fw * 1.6, min(f, 1.0 - f));
  float line = max(l.x, l.y);
  float r = length(p);
  float glow = exp(-r * r * 2.0);
  float t = floor(uTime * 0.55 + hash(id) * 8.0);
  float lit = step(0.80, hash(id + t * 0.37));
  float litMask = smoothstep(1.1, 0.1, r);
  vec2 gi = g + 0.5;
  vec2 cid = floor(gi);
  vec2 cf = fract(gi) - 0.5;
  float isP = step(0.88, hash(cid * 1.7 + 3.1));
  float px = (1.0 - smoothstep(0.0, fw.y * 1.4, abs(cf.y))) * step(abs(cf.x), 0.09);
  float py = (1.0 - smoothstep(0.0, fw.x * 1.4, abs(cf.x))) * step(abs(cf.y), 0.09);
  float plus = max(px, py) * isP;
  vec3 col = uBg;
  col = mix(col, uGlow, glow * 0.28);
  col = mix(col, uAccent, lit * litMask * uLit * (0.2 + 0.4 * hash(id + 9.0)));
  col = mix(col, uInk, clamp(line * 0.08 * uGrid, 0.0, 1.0));
  col = mix(col, uInk, clamp(plus * 0.6 * uGrid, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}`;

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
  let size = h * 0.94;
  ctx.font = `800 ${size}px ${font}`;
  const m = ctx.measureText(word).width;
  if (m > w * 0.94) size *= (w * 0.94) / m;
  ctx.font = `800 ${size}px ${font}`;
  ctx.textAlign = "center";
  ctx.fillText(word, w / 2, h * 0.53);
}

export default function BlockchainHero() {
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
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const BG = new THREE.Color("#FFFFFF");
    const INK = new THREE.Color("#09090B");
    const ACCENT = new THREE.Color("#0EA5E9");
    const GLOW = new THREE.Color("#38BDF8");

    renderer.setClearColor(BG, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 8);

    const world = new THREE.Group();
    scene.add(world);

    const backdropMat = new THREE.ShaderMaterial({
      vertexShader: VERT_SCREEN,
      fragmentShader: FRAG_BACKDROP,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uBg: { value: BG },
        uGlow: { value: GLOW },
        uAccent: { value: ACCENT },
        uInk: { value: INK },
        uTime: { value: 0 },
        uAspect: { value: 1 },
        uLit: { value: 1 },
        uGrid: { value: 1 },
        uOffset: { value: new THREE.Vector2() },
      },
    });
    const screenGeo = new THREE.PlaneGeometry(2, 2);
    const backdrop = new THREE.Mesh(screenGeo, backdropMat);
    backdrop.frustumCulled = false;
    backdrop.renderOrder = -10;
    scene.add(backdrop);

    const wordCanvas = document.createElement("canvas");
    wordCanvas.width = 2048;
    wordCanvas.height = 600;
    const fontFamily =
      '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    drawWord(wordCanvas, "BLOCKCHAIN", fontFamily);

    const wordTex = new THREE.CanvasTexture(wordCanvas);
    wordTex.anisotropy = 4;

    const wordMat = new THREE.ShaderMaterial({
      vertexShader: VERT_UV,
      fragmentShader: FRAG_WORD,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: wordTex },
        uColor: { value: INK },
        uOpacity: { value: 1 },
        uAspect: { value: 2048 / 600 },
        uCols: { value: 22 },
        uTime: { value: 0 },
      },
    });

    const wordGeo = new THREE.PlaneGeometry(1, 1);
    const wordMesh = new THREE.Mesh(wordGeo, wordMat);
    wordMesh.position.set(0, 0, -1.2);
    world.add(wordMesh);

    let mx = 0;
    let my = 0;
    let mxS = 0;
    let myS = 0;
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
      backdropMat.uniforms.uAspect.value = aspect;
      const tan = Math.tan(THREE.MathUtils.degToRad(19));
      const heroW = 2 * tan * 9.2 * aspect * (aspect < 1 ? 0.94 : 1.0);
      wordMesh.scale.set(heroW, heroW / (2048 / 600), 1);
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

    const onPointer = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      my = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    if (!reduce) stage.addEventListener("pointermove", onPointer, { passive: true });

    document.fonts?.ready
      .then(() => {
        if (dead) return;
        drawWord(wordCanvas, "BLOCKCHAIN", fontFamily);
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
      mxS += (mx - mxS) * 0.08;
      myS += (my - myS) * 0.08;

      world.rotation.y = mxS * 0.04;
      world.rotation.x = myS * 0.03;

      const t = reduce ? 0 : time;
      backdropMat.uniforms.uTime.value = t;
      (backdropMat.uniforms.uOffset.value as THREE.Vector2).set(
        mxS * 0.25,
        -myS * 0.25
      );
      wordMat.uniforms.uTime.value = t;

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointermove", onPointer);
      wordTex.dispose();
      wordMat.dispose();
      wordGeo.dispose();
      backdropMat.dispose();
      screenGeo.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      ref={stageRef}
      aria-label="Blockchain Hero"
      className="sticky top-0 z-0 h-screen w-full overflow-hidden bg-paper"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 block h-full w-full"
        aria-hidden="true"
      />
    </section>
  );
}

