"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col space-y-6 z-10"
          >
            <div className="inline-block px-4 py-2 rounded-full glass border border-primary/30 w-max mb-4">
              <span className="text-sm font-medium bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                AI/ML Engineer | Python Enthusiast
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I'm <br/>
              <span className="text-glow bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                Mehul Kumar
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
              Building intelligent machine learning solutions and AI-powered applications to solve real-world problems.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <a 
                href="#projects" 
                className="group relative px-8 py-4 bg-primary text-black font-semibold rounded-lg overflow-hidden transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,210,255,0.4)]"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                <span className="relative z-10">View Projects</span>
                <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a 
                href="/Mehul_Kumar_Resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 glass-card hover:bg-white/5 text-white font-semibold rounded-lg transition-all hover:scale-105 flex items-center justify-center gap-2 border border-white/10 hover:border-primary/50"
              >
                <span>Download Resume</span>
                <Download size={20} className="group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <a href="https://github.com/mehul2376" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all p-3 glass-card rounded-full border border-white/10 hover:border-primary/50">
                <Github size={22} />
              </a>
              <a href="https://www.linkedin.com/in/mehul-kumar-195939289/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0a66c2] hover:scale-110 transition-all p-3 glass-card rounded-full border border-white/10 hover:border-[#0a66c2]/50">
                <Linkedin size={22} />
              </a>
              <a href="https://x.com/MehulKumar23456" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all p-3 glass-card rounded-full border border-white/10 hover:border-primary/50">
                <Twitter size={22} />
              </a>
            </div>
          </motion.div>

          {/* 3D Visual Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative z-0 flex justify-center items-center"
          >
            {/* Soft background glow for the 3D object */}
            <div className="absolute w-64 h-64 bg-primary/20 rounded-full blur-[100px]"></div>
            <div className="absolute w-48 h-48 bg-purple-500/20 rounded-full blur-[80px] translate-x-10 translate-y-10"></div>
            
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/30 shadow-[0_0_40px_rgba(0,210,255,0.2)]">
              <Image 
                src="/profile.png" 
                alt="Mehul Kumar" 
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
