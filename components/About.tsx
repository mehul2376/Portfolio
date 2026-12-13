"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, Brain, Trophy } from "lucide-react";

export default function About() {
  const stats = [
    { label: "CGPA", value: "8.86", icon: GraduationCap, color: "text-blue-400", glow: "rgba(59,130,246,0.3)" },
    { label: "Projects", value: "5+", icon: Trophy, color: "text-yellow-400", glow: "rgba(234,179,8,0.3)" },
    { label: "Main Language", value: "Python", icon: Code2, color: "text-green-400", glow: "rgba(34,197,94,0.3)" },
    { label: "Focus Area", value: "AI/ML", icon: Brain, color: "text-purple-400", glow: "rgba(168,85,247,0.3)" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-purple-600/8 rounded-full blur-[120px] pointer-events-none" />

      {/* Circuit-board decorative lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,210,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,210,255,1) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-holo">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-purple-500 to-transparent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Main Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-gray-300 text-lg leading-relaxed glass-card card-3d p-8 relative overflow-hidden"
          >
            {/* Holographic top edge */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
            {/* Scan line */}
            <div className="absolute left-0 right-0 h-[1px] bg-primary/20 pointer-events-none"
              style={{ animation: "scan-sweep 5s linear infinite", top: "0" }}
            />

            <p>
              I am a B.Tech Computer Science Engineering student from Chartered Institute of Technology, Abu Road, Rajasthan.
              My passion lies in exploring the vast potential of Artificial Intelligence and Machine Learning.
            </p>
            <p>
              Currently, I am building practical projects using{" "}
              <span className="text-white font-semibold">Python, Pandas, NumPy, Scikit-learn, Streamlit,</span>{" "}
              and essential data analysis tools. I enjoy uncovering patterns in data and developing models that solve complex problems.
            </p>
            <p className="text-primary/90 font-medium border-l-4 border-primary pl-4 my-6">
              "My goal is to become an industry-ready AI/ML Engineer by working on real-world projects, improving model building skills, and learning deployment of simple AI applications."
            </p>

            {/* Bottom accent */}
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-40" />
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4 md:gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.04 }}
                className="glass-card card-3d p-6 flex flex-col items-center justify-center text-center space-y-3 glass-card-hover group transition-all relative overflow-hidden"
                style={{ boxShadow: `0 0 0 0 ${stat.glow}` }}
              >
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none"
                  style={{ borderTop: `2px solid ${stat.glow.replace("0.3)", "0.6)")}`, borderRight: `2px solid ${stat.glow.replace("0.3)", "0.6)")}` }}
                />
                <div className={`p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors ${stat.color} relative`}>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: `radial-gradient(circle, ${stat.glow} 0%, transparent 70%)`, filter: "blur(8px)" }}
                  />
                  <stat.icon size={28} className="relative z-10" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-white mb-1">{stat.value}</h4>
                  <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
