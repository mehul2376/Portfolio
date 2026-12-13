"use client";

import { motion } from "framer-motion";
import { Terminal, Database, BrainCircuit, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Programming",
    icon: Terminal,
    color: "from-blue-500 to-cyan-400",
    glowColor: "rgba(0,210,255,0.2)",
    skills: ["Python", "C++", "Java Basic", "SQL", "HTML", "CSS"],
  },
  {
    title: "AI / ML",
    icon: BrainCircuit,
    color: "from-purple-500 to-pink-500",
    glowColor: "rgba(138,43,226,0.2)",
    skills: ["Machine Learning", "Classification", "Regression", "KNN", "Logistic Regression", "Model Evaluation", "Data Preprocessing"],
  },
  {
    title: "Libraries",
    icon: Database,
    color: "from-green-400 to-emerald-600",
    glowColor: "rgba(34,197,94,0.2)",
    skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "from-orange-400 to-red-500",
    glowColor: "rgba(249,115,22,0.2)",
    skills: ["Streamlit", "Power BI", "GitHub", "VS Code", "Jupyter Notebook"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

// Skill badge colors cycling
const BADGE_COLORS = [
  "hover:border-cyan-500/60 hover:text-cyan-300 hover:shadow-[0_0_12px_rgba(0,210,255,0.25)]",
  "hover:border-purple-500/60 hover:text-purple-300 hover:shadow-[0_0_12px_rgba(138,43,226,0.25)]",
  "hover:border-blue-500/60 hover:text-blue-300 hover:shadow-[0_0_12px_rgba(59,130,246,0.25)]",
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-600/6 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-600/6 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-holo">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-purple-500 to-transparent mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A comprehensive toolkit I use to build intelligent models and robust applications.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="glass-card card-3d p-8 group relative overflow-hidden glass-card-hover"
            >
              {/* Decorative gradient blur bg */}
              <div className={`absolute -right-10 -top-10 w-36 h-36 bg-gradient-to-br ${category.color} rounded-full blur-[60px] opacity-20 group-hover:opacity-50 transition-opacity duration-500`} />
              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
              {/* Top left corner */}
              <div className="absolute top-0 left-0 w-6 h-6 pointer-events-none opacity-50"
                style={{ borderTop: "1.5px solid #00d2ff", borderLeft: "1.5px solid #00d2ff" }}
              />

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-10 text-white shadow-lg relative`}>
                  {/* Icon glow halo */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: `radial-gradient(circle, ${category.glowColor} 0%, transparent 70%)`, filter: "blur(6px)" }}
                  />
                  <category.icon size={24} className="relative z-10" />
                </div>
                <h3 className="text-2xl font-bold text-white tracking-wide">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-3 relative z-10">
                {category.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className={`px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-lg transition-all cursor-default ${BADGE_COLORS[si % BADGE_COLORS.length]}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
