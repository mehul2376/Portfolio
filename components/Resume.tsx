"use client";

import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";

export default function Resume() {
  return (
    <section id="resume" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-10 md:p-16 text-center relative overflow-hidden border border-primary/20 shadow-[0_0_30px_rgba(0,210,255,0.05)]"
        >
          {/* Decorative neon line on top */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>

          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full text-primary mb-8">
            <FileText size={40} />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            My <span className="text-primary">Resume</span>
          </h2>
          
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Download my resume to know more about my education, skills, projects, and AI/ML internship profile.
          </p>

          <a 
            href="/Mehul_Kumar_Resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-black font-bold text-lg rounded-full overflow-hidden transition-transform hover:scale-105 shadow-[0_0_20px_rgba(0,210,255,0.4)]"
          >
            <span className="absolute inset-0 w-full h-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></span>
            <span className="relative z-10">Download Resume</span>
            <Download size={24} className="relative z-10 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
