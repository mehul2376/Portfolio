"use client";

import { motion } from "framer-motion";
import { Target } from "lucide-react";

const journeySteps = [
  {
    title: "Python Programming",
    description: "Mastering core Python concepts, data structures, and object-oriented programming for solid foundation.",
    color: "#00d2ff",
  },
  {
    title: "Data Analysis",
    description: "Learning to clean, manipulate, and analyze datasets using NumPy and Pandas effectively.",
    color: "#8a2be2",
  },
  {
    title: "Machine Learning Algorithms",
    description: "Understanding the math and implementation of core algorithms from scratch and using Scikit-learn.",
    color: "#00d2ff",
  },
  {
    title: "Classification and Regression",
    description: "Building predictive models using KNN, Logistic Regression, and evaluating model performance accurately.",
    color: "#8a2be2",
  },
  {
    title: "Streamlit App Deployment",
    description: "Creating interactive web applications to deploy machine learning models quickly using Streamlit.",
    color: "#00d2ff",
  },
  {
    title: "AI/ML Project Building",
    description: "Combining all skills to build end-to-end real-world projects from data collection to deployment.",
    color: "#8a2be2",
  }
];

export default function Training() {
  return (
    <section id="journey" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/4 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Learning <span className="text-holo">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-purple-500 to-transparent mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            My structured path to mastering Artificial Intelligence and Machine Learning through consistent practice and project building.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical glowing timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 pointer-events-none"
            style={{
              background: "linear-gradient(to bottom, #00d2ff, #8a2be2, transparent)",
              opacity: 0.4,
              boxShadow: "0 0 12px #00d2ff",
            }}
          />

          <div className="space-y-12">
            {journeySteps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center justify-start md:justify-between w-full ${isEven ? "md:flex-row-reverse" : "md:flex-row"}`}
                >

                  {/* Timeline node */}
                  <div className="absolute left-8 md:left-1/2 w-10 h-10 rounded-full bg-[#050505] -translate-x-1/2 flex items-center justify-center z-10"
                    style={{ border: `2px solid ${step.color}`, boxShadow: `0 0 14px ${step.color}` }}
                  >
                    {/* Pulse ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{ border: `1.5px solid ${step.color}` }}
                      animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: index * 0.4 }}
                    />
                    {/* Inner dot */}
                    <div className="w-3 h-3 rounded-full"
                      style={{ background: step.color, boxShadow: `0 0 8px ${step.color}` }}
                    />
                  </div>

                  {/* Spacer for alternating */}
                  <div className="hidden md:block w-5/12" />

                  {/* Card */}
                  <div className="w-full md:w-5/12 pl-20 md:pl-0">
                    <motion.div
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="glass-card card-3d p-6 glass-card-hover group relative overflow-hidden transition-all"
                      style={{ borderLeft: `3px solid ${step.color}40` }}
                    >
                      {/* Top edge glow */}
                      <div className="absolute top-0 left-0 right-0 h-[1px]"
                        style={{ background: `linear-gradient(90deg, ${step.color}, transparent)`, opacity: 0.5 }}
                      />
                      {/* Hover ambient glow */}
                      <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{ background: `radial-gradient(circle, ${step.color}30 0%, transparent 70%)`, filter: "blur(10px)" }}
                      />

                      <div className="flex items-center gap-3 mb-3 relative z-10">
                        <Target size={20} style={{ color: step.color }} className="group-hover:scale-110 transition-transform flex-shrink-0" />
                        <h3 className="text-xl font-bold text-white tracking-wide">{step.title}</h3>
                      </div>
                      <p className="text-gray-400 leading-relaxed text-sm relative z-10">
                        {step.description}
                      </p>

                      {/* Step number badge */}
                      <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest opacity-30"
                        style={{ color: step.color }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>
                    </motion.div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
