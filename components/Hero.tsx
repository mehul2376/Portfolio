"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Twitter } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import robot to avoid SSR issues (uses browser APIs)
const RobotHero = dynamic(() => import("./RobotHero"), { ssr: false });

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-based parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Text slides up + fades out gently on scroll
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Robot slides down + fades on scroll
  const robotY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const robotOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,210,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,210,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 40%, rgba(5,5,5,0.8) 100%)",
        }}
      />

      {/* Extra ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,210,255,0.06) 0%, transparent 70%)", filter: "blur(80px)" }}
      />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(138,43,226,0.06) 0%, transparent 70%)", filter: "blur(80px)" }}
      />

      {/* Floating background particles */}
      {[
        { x: "5%",  y: "30%", delay: 0,   dur: 7,  size: 3, color: "#00d2ff" },
        { x: "92%", y: "20%", delay: 1.5, dur: 6,  size: 2, color: "#8a2be2" },
        { x: "88%", y: "70%", delay: 0.8, dur: 8,  size: 3, color: "#00d2ff" },
        { x: "3%",  y: "75%", delay: 2.2, dur: 5,  size: 2, color: "#8a2be2" },
        { x: "50%", y: "3%",  delay: 1.0, dur: 9,  size: 2, color: "#00d2ff" },
        { x: "70%", y: "92%", delay: 3.0, dur: 6,  size: 3, color: "#8a2be2" },
        { x: "28%", y: "95%", delay: 0.4, dur: 7.5, size: 2, color: "#00d2ff" },
      ].map((p, i) => (
        <motion.div key={i}
          className="absolute rounded-full pointer-events-none"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size, background: p.color, boxShadow: `0 0 8px ${p.color}` }}
          animate={{ y: [0, -24, 0], opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* ─── LEFT: Text Content ─── */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="flex flex-col space-y-6 z-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="inline-block px-4 py-2 rounded-full glass border border-primary/30 w-max"
            >
              <span className="text-sm font-medium text-holo">
                AI/ML Engineer · Python Enthusiast
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight drop-shadow-[0_0_40px_rgba(0,210,255,0.2)]"
            >
              Hi, I&apos;m <br />
              <span className="text-holo">
                Mehul Kumar
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed"
            >
              Building intelligent machine learning solutions and AI-powered
              applications to solve real-world problems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <a
                href="#projects"
                className="group relative px-8 py-4 bg-primary text-black font-semibold rounded-lg overflow-hidden transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,210,255,0.4)]"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <span className="relative z-10">View Projects</span>
                <ArrowRight
                  size={20}
                  className="relative z-10 group-hover:translate-x-1 transition-transform"
                />
              </a>

              <a
                href="#contact"
                className="group px-8 py-4 glass-card hover:bg-white/5 text-white font-semibold rounded-lg transition-all hover:scale-105 flex items-center justify-center gap-2 border border-white/10 hover:border-primary/50"
              >
                <span>Get in Touch</span>
                <Mail
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="flex items-center gap-4 pt-2"
            >
              <a
                href="https://github.com/mehul2376"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white hover:scale-110 transition-all p-3 glass-card rounded-full border border-white/10 hover:border-primary/50"
              >
                <Github size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/mehul-kumar-195939289/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
                className="text-gray-400 hover:text-[#0a66c2] hover:scale-110 transition-all p-3 glass-card rounded-full border border-white/10 hover:border-[#0a66c2]/50"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="https://x.com/MehulKumar23456"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white hover:scale-110 transition-all p-3 glass-card rounded-full border border-white/10 hover:border-primary/50"
              >
                <Twitter size={22} />
              </a>
            </motion.div>
          </motion.div>

          {/* ─── RIGHT: 3D Robot ─── */}
          <motion.div
            style={{ y: robotY, opacity: robotOpacity }}
            className="relative flex justify-center items-center"
          >
            <RobotHero />
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-500 tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-gray-600 flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
