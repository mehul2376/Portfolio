"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, Brain, Trophy } from "lucide-react";

export default function About() {
  const stats = [
    { label: "CGPA", value: "8.86", icon: GraduationCap, color: "text-blue-400" },
    { label: "Projects", value: "5+", icon: Trophy, color: "text-yellow-400" },
    { label: "Main Language", value: "Python", icon: Code2, color: "text-green-400" },
    { label: "Focus Area", value: "AI/ML", icon: Brain, color: "text-purple-400" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-gray-300 text-lg leading-relaxed glass-card p-8"
          >
            <p>
              I am a B.Tech Computer Science Engineering student from Chartered Institute of Technology, Abu Road, Rajasthan. 
              My passion lies in exploring the vast potential of Artificial Intelligence and Machine Learning.
            </p>
            <p>
              Currently, I am building practical projects using <span className="text-white font-semibold">Python, Pandas, NumPy, Scikit-learn, Streamlit,</span> and essential data analysis tools. 
              I enjoy uncovering patterns in data and developing models that can solve complex problems.
            </p>
            <p className="text-primary/90 font-medium border-l-4 border-primary pl-4 my-6">
              "My goal is to become an industry-ready AI/ML Engineer by working on real-world projects, improving model building skills, and learning deployment of simple AI applications."
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4 md:gap-6"
          >
            {stats.map((stat) => (
              <motion.div 
                key={stat.label}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card p-6 flex flex-col items-center justify-center text-center space-y-3 glass-card-hover group transition-all"
              >
                <div className={`p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors ${stat.color}`}>
                  <stat.icon size={28} />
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
