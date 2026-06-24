"use client";

import { motion } from "framer-motion";
import { Terminal, Database, BrainCircuit, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Programming",
    icon: Terminal,
    color: "from-blue-500 to-cyan-400",
    skills: ["Python", "C++", "Java Basic", "SQL", "HTML", "CSS"],
  },
  {
    title: "AI / ML",
    icon: BrainCircuit,
    color: "from-purple-500 to-pink-500",
    skills: ["Machine Learning", "Classification", "Regression", "KNN", "Logistic Regression", "Model Evaluation", "Data Preprocessing"],
  },
  {
    title: "Libraries",
    icon: Database,
    color: "from-green-400 to-emerald-600",
    skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "from-orange-400 to-red-500",
    skills: ["Streamlit", "Power BI", "GitHub", "VS Code", "Jupyter Notebook"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent mx-auto rounded-full mb-6"></div>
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
              className="glass-card p-8 group relative overflow-hidden glass-card-hover"
            >
              {/* Decorative gradient blur */}
              <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${category.color} rounded-full blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-10 text-white shadow-lg`}>
                  <category.icon size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white tracking-wide">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:border-primary/50 hover:text-white transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
