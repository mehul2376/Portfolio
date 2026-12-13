"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

// Floating data glyphs around the photo
const GLYPHS = [
  { text: "01001", x: "6%",  y: "18%", delay: 0   },
  { text: "AI",    x: "82%", y: "10%", delay: 0.6 },
  { text: "∑∇",   x: "88%", y: "52%", delay: 1.2 },
  { text: "ML",    x: "4%",  y: "58%", delay: 0.3 },
  { text: "∞",     x: "45%", y: "4%",  delay: 1.8 },
  { text: "⟨ψ⟩",  x: "74%", y: "84%", delay: 0.9 },
  { text: "∂ƒ",   x: "12%", y: "84%", delay: 1.5 },
  { text: "NLP",   x: "60%", y: "90%", delay: 2.1 },
];

// Orbit ring definitions
const RINGS = [
  { rx: 130, ry: 30, color: "#00d2ff", delay: 0,   duration: 7,  opacity: 0.5,  strokeWidth: 1.4, rotate: 0   },
  { rx: 110, ry: 24, color: "#8a2be2", delay: 1.5, duration: 9,  opacity: 0.35, strokeWidth: 0.9, rotate: 25  },
  { rx: 150, ry: 36, color: "#00d2ff", delay: 3,   duration: 12, opacity: 0.25, strokeWidth: 0.6, rotate: -15 },
];

export default function RobotHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // Mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 40, damping: 20, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // 3D perspective tilt
  const perspX = useTransform(smoothX, [-250, 250], [8, -8]);
  const perspY = useTransform(smoothY, [-250, 250], [-6, 6]);

  useEffect(() => { setMounted(true); }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full flex justify-center items-center select-none"
      style={{ minHeight: "560px", perspective: "900px" }}
    >
      {/* ── AMBIENT GLOW LAYERS ── */}
      <div className="absolute rounded-full pointer-events-none"
        style={{ width: 420, height: 420, background: "radial-gradient(circle, rgba(0,210,255,0.14) 0%, transparent 70%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", filter: "blur(50px)" }}
      />
      <div className="absolute rounded-full pointer-events-none"
        style={{ width: 260, height: 260, background: "radial-gradient(circle, rgba(138,43,226,0.12) 0%, transparent 70%)", top: "60%", left: "55%", transform: "translate(-50%,-50%)", filter: "blur(60px)" }}
      />
      <div className="absolute rounded-full pointer-events-none"
        style={{ width: 180, height: 180, background: "radial-gradient(circle, rgba(0,210,255,0.08) 0%, transparent 70%)", top: "10%", left: "50%", transform: "translateX(-50%)", filter: "blur(40px)" }}
      />

      {/* ── HOLOGRAPHIC ORBIT RINGS (behind photo) ── */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none" style={{ zIndex: 2 }}>
        <svg width="440" height="440" viewBox="-220 -220 440 440">
          {RINGS.map((r, i) => (
            <motion.ellipse
              key={i}
              cx="0" cy="0"
              rx={r.rx} ry={r.ry}
              stroke={r.color}
              strokeWidth={r.strokeWidth}
              fill="none"
              opacity={r.opacity}
              strokeDasharray="8 12"
              animate={{ rotate: [r.rotate, r.rotate + 360] }}
              transition={{ duration: r.duration, repeat: Infinity, ease: "linear", delay: r.delay }}
              style={{ transformOrigin: "0px 0px" }}
            />
          ))}
          {/* Spinning glowing dot on primary ring */}
          <motion.g
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "0px 0px" }}
          >
            <circle cx="130" cy="0" r="5" fill="#00d2ff" opacity="0.9">
              <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
            </circle>
          </motion.g>
          {/* Spinning glowing dot on secondary ring */}
          <motion.g
            animate={{ rotate: [180, 540] }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "0px 0px" }}
          >
            <circle cx="110" cy="0" r="4" fill="#8a2be2" opacity="0.8">
              <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </motion.g>
        </svg>
      </div>

      {/* ── FLOATING DATA GLYPHS ── */}
      {GLYPHS.map((g, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none font-mono text-xs tracking-widest"
          style={{
            left: g.x, top: g.y,
            color: i % 2 === 0 ? "#00d2ff" : "#8a2be2",
            opacity: 0.55,
            textShadow: `0 0 8px ${i % 2 === 0 ? "#00d2ff" : "#8a2be2"}`,
            zIndex: 3,
          }}
          animate={{ y: [0, -10, 0], opacity: [0.4, 0.75, 0.4] }}
          transition={{ duration: 4 + i * 0.5, delay: g.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {g.text}
        </motion.div>
      ))}

      {/* ── 3D PERSPECTIVE WRAPPER ── */}
      <motion.div
        style={{ rotateX: perspY, rotateY: perspX, transformStyle: "preserve-3d", zIndex: 10, position: "relative" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
        >
          {/* Float animation */}
          <motion.div
            animate={{ y: [0, -14, 0, -8, 0], x: [0, 4, 0, -4, 0] }}
            transition={{ duration: 6.5, ease: "easeInOut", repeat: Infinity }}
          >

            {/* ── HOLOGRAPHIC PHOTO FRAME ── */}
            <div className="relative" style={{ width: 300, height: 380 }}>

              {/* Outer glow frame ring */}
              <div className="absolute inset-0 rounded-[2rem] pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, rgba(0,210,255,0.25) 0%, rgba(138,43,226,0.25) 50%, rgba(0,210,255,0.1) 100%)",
                  padding: "2px",
                  borderRadius: "2rem",
                }}
              >
                <div className="w-full h-full rounded-[calc(2rem-2px)]"
                  style={{ background: "#050505" }}
                />
              </div>

              {/* Animated neon border */}
              <motion.div
                className="absolute inset-0 rounded-[2rem] pointer-events-none"
                style={{ border: "1.5px solid rgba(0,210,255,0.5)" }}
                animate={{ borderColor: ["rgba(0,210,255,0.5)", "rgba(138,43,226,0.6)", "rgba(0,210,255,0.5)"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Shadow depth layer */}
              <div className="absolute inset-0 rounded-[2rem] pointer-events-none"
                style={{
                  boxShadow: "0 0 40px rgba(0,210,255,0.2), 0 0 80px rgba(138,43,226,0.1), inset 0 0 30px rgba(0,0,0,0.5)",
                }}
              />

              {/* ── PHOTO ── */}
              <div className="absolute inset-[3px] rounded-[calc(2rem-3px)] overflow-hidden">
                {/* Holographic color overlay */}
                <div className="absolute inset-0 z-10 pointer-events-none rounded-[inherit]"
                  style={{
                    background: "linear-gradient(160deg, rgba(0,210,255,0.08) 0%, transparent 40%, rgba(138,43,226,0.06) 100%)",
                  }}
                />
                {/* Scan line sweep */}
                <motion.div
                  className="absolute left-0 right-0 h-[2px] z-20 pointer-events-none"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(0,210,255,0.5), transparent)" }}
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <Image
                  src="/profile.png"
                  alt="Mehul Kumar"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="300px"
                />
              </div>

              {/* ── HUD CORNER BRACKETS ── */}
              {/* Top-left */}
              <motion.div className="absolute top-2 left-2 w-7 h-7 pointer-events-none z-20"
                style={{ borderTop: "2px solid #00d2ff", borderLeft: "2px solid #00d2ff", borderRadius: "4px 0 0 0" }}
                animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}
              />
              {/* Top-right */}
              <motion.div className="absolute top-2 right-2 w-7 h-7 pointer-events-none z-20"
                style={{ borderTop: "2px solid #8a2be2", borderRight: "2px solid #8a2be2", borderRadius: "0 4px 0 0" }}
                animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              {/* Bottom-left */}
              <motion.div className="absolute bottom-2 left-2 w-7 h-7 pointer-events-none z-20"
                style={{ borderBottom: "2px solid #8a2be2", borderLeft: "2px solid #8a2be2", borderRadius: "0 0 0 4px" }}
                animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
              {/* Bottom-right */}
              <motion.div className="absolute bottom-2 right-2 w-7 h-7 pointer-events-none z-20"
                style={{ borderBottom: "2px solid #00d2ff", borderRight: "2px solid #00d2ff", borderRadius: "0 0 4px 0" }}
                animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
              />

              {/* ── BOTTOM HUD BADGE ── */}
              <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none px-3 pb-3">
                <motion.div
                  className="glass rounded-xl px-4 py-2 flex items-center justify-between"
                  style={{ border: "1px solid rgba(0,210,255,0.3)", background: "rgba(5,5,5,0.75)" }}
                  animate={{ borderColor: ["rgba(0,210,255,0.3)", "rgba(138,43,226,0.4)", "rgba(0,210,255,0.3)"] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex items-center gap-2">
                    {/* Live dot */}
                    <motion.div
                      className="w-2 h-2 rounded-full bg-primary"
                      animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <span className="font-mono text-[10px] text-primary tracking-widest uppercase">AI Active</span>
                  </div>
                  {/* Mini equaliser bars */}
                  <div className="flex items-end gap-[3px] h-4">
                    {[3, 5, 4, 7, 5, 3, 6].map((h, i) => (
                      <motion.div key={i}
                        className="w-[3px] rounded-full"
                        style={{ background: i % 2 === 0 ? "#00d2ff" : "#8a2be2" }}
                        animate={{ height: [h, h + 4, h - 1, h + 6, h] }}
                        transition={{ duration: 0.9 + i * 0.1, repeat: Infinity, ease: "easeInOut", delay: i * 0.08 }}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* ── SIDE PULSE LINES ── */}
              <motion.div className="absolute left-0 top-1/4 bottom-1/4 w-[2px] pointer-events-none z-20"
                style={{ background: "linear-gradient(to bottom, transparent, #00d2ff, transparent)" }}
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div className="absolute right-0 top-1/4 bottom-1/4 w-[2px] pointer-events-none z-20"
                style={{ background: "linear-gradient(to bottom, transparent, #8a2be2, transparent)" }}
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />

              {/* Floor reflection */}
              <div className="absolute -bottom-6 left-4 right-4 h-6 pointer-events-none"
                style={{
                  background: "linear-gradient(to bottom, rgba(0,210,255,0.08), transparent)",
                  filter: "blur(4px)",
                  borderRadius: "0 0 50% 50%",
                }}
              />
            </div>

          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── FLOATING PARTICLES ── */}
      {[
        { x: "16%", y: "20%", delay: 0,   color: "#00d2ff", size: 6 },
        { x: "80%", y: "14%", delay: 1.2, color: "#8a2be2", size: 5 },
        { x: "6%",  y: "66%", delay: 0.6, color: "#00d2ff", size: 4 },
        { x: "84%", y: "60%", delay: 1.8, color: "#8a2be2", size: 6 },
        { x: "50%", y: "5%",  delay: 2.4, color: "#00d2ff", size: 4 },
        { x: "20%", y: "88%", delay: 0.9, color: "#8a2be2", size: 5 },
        { x: "74%", y: "85%", delay: 1.5, color: "#00d2ff", size: 4 },
        { x: "34%", y: "12%", delay: 3.0, color: "#8a2be2", size: 3 },
        { x: "65%", y: "26%", delay: 0.4, color: "#00d2ff", size: 3 },
      ].map((p, i) => (
        <motion.div key={i}
          className="absolute rounded-full pointer-events-none"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size, background: p.color, boxShadow: `0 0 10px ${p.color}`, zIndex: 4 }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.95, 0.3], scale: [1, 1.5, 1] }}
          transition={{ duration: 3.5 + i * 0.4, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* ── OUTER HUD CORNERS (section-level) ── */}
      {[
        { top: 6,  left: 6,  borderTop: true,  borderLeft: true,  color: "#00d2ff", delay: 0   },
        { top: 6,  right: 6, borderTop: true,  borderRight: true, color: "#8a2be2", delay: 0.5 },
        { bottom: 6, left: 6,  borderBottom: true, borderLeft: true,  color: "#8a2be2", delay: 1   },
        { bottom: 6, right: 6, borderBottom: true, borderRight: true, color: "#00d2ff", delay: 1.5 },
      ].map((b, i) => (
        <motion.div key={i}
          className="absolute pointer-events-none"
          style={{
            top: b.top, bottom: b.bottom, left: b.left, right: b.right,
            borderTop:    b.borderTop    ? `2px solid ${b.color}` : undefined,
            borderRight:  b.borderRight  ? `2px solid ${b.color}` : undefined,
            borderBottom: b.borderBottom ? `2px solid ${b.color}` : undefined,
            borderLeft:   b.borderLeft   ? `2px solid ${b.color}` : undefined,
            width: 28, height: 28, zIndex: 5,
          }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: b.delay }}
        />
      ))}

      {/* ── BOTTOM STATUS TEXT ── */}
      <motion.div
        className="absolute bottom-1 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{ zIndex: 5 }}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <span className="font-mono text-[9px] tracking-[4px] text-primary uppercase">
          SYS.ONLINE ▶ AI ACTIVE
        </span>
      </motion.div>

    </div>
  );
}
