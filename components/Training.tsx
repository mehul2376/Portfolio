"use client";

import { motion } from "framer-motion";
import { Target } from "lucide-react";

const journeySteps = [
  {
    title: "Python Programming",
    description: "Mastering core Python concepts, data structures, and object-oriented programming for solid foundation.",
  },
  {
    title: "Data Analysis",
    description: "Learning to clean, manipulate, and analyze datasets using NumPy and Pandas effectively.",
  },
  {
    title: "Machine Learning Algorithms",
    description: "Understanding the math and implementation of core algorithms from scratch and using Scikit-learn.",
  },
  {
    title: "Classification and Regression",
    description: "Building predictive models using KNN, Logistic Regression, and evaluating model performance accurately.",
  },
  {
    title: "Streamlit App Deployment",
    description: "Creating interactive web applications to deploy machine learning models quickly using Streamlit.",
  },
  {
    title: "AI/ML Project Building",
    description: "Combining all skills to build end-to-end real-world projects from data collection to deployment.",
  }
];

export default function Training() {
  return (
    <section id="journey" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Learning <span className="text-primary">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            My structured path to mastering Artificial Intelligence and Machine Learning through consistent practice and project building.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Glowing Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-purple-500 to-transparent -translate-x-1/2 opacity-30 shadow-[0_0_15px_#00d2ff]"></div>

          <div className="space-y-12">
            {journeySteps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center justify-start md:justify-between w-full ${isEven ? "md:flex-row-reverse" : "md:flex-row"}`}
                >
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-8 h-8 rounded-full bg-[#050505] border-2 border-primary -translate-x-1/2 flex items-center justify-center z-10 shadow-[0_0_10px_#00d2ff]">
                    <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                  </div>

                  {/* Empty space for alternating layout on desktop */}
                  <div className="hidden md:block w-5/12"></div>

                  {/* Card Content */}
                  <div className="w-full md:w-5/12 pl-20 md:pl-0">
                    <div className="glass-card p-6 glass-card-hover group border-l-4 border-l-primary/50 md:border-l-white/5 hover:border-l-primary transition-colors">
                      <div className="flex items-center gap-3 mb-3">
                        <Target className="text-primary group-hover:scale-110 transition-transform" size={20} />
                        <h3 className="text-xl font-bold text-white tracking-wide">{step.title}</h3>
                      </div>
                      <p className="text-gray-400 leading-relaxed text-sm">
                        {step.description}
                      </p>
                    </div>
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
