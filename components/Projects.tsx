"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Activity } from "lucide-react";

const projects = [
  {
    title: "AI Medicine Reminder System",
    description: "A smart medicine reminder project with reminder management, user dashboard, medicine history, and AI assistant concept.",
    tech: ["React", "TypeScript", "Motoko", "ICP", "Tailwind CSS"],
    github: "#",
    live: "#"
  },
  {
    title: "Iris Flower Classification",
    description: "Machine learning classification project using Iris dataset with model training, prediction, and evaluation.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    github: "#",
    live: "#"
  },
  {
    title: "OCR + GenAI Food Label Assistant",
    description: "An AI assistant that reads food labels using OCR and gives simple health-related explanation using AI reasoning.",
    tech: ["Python", "Streamlit", "OCR", "GenAI"],
    github: "#",
    live: "#"
  },
  {
    title: "Free AI Hub",
    description: "A website idea for listing useful free AI tools for students, creators, and developers.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "#",
    live: "#"
  },
  {
    title: "TCP/IP Client Server App",
    description: "A C++ Qt networking learning project that demonstrates client-server communication.",
    tech: ["C++", "Qt", "TCP/IP Networking"],
    github: "#",
    live: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A showcase of my recent work in AI, Machine Learning, and Software Development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card flex flex-col h-full overflow-hidden group glass-card-hover"
            >
              <div className="p-8 flex flex-col flex-grow relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <Activity size={24} />
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} className="text-gray-400 hover:text-white transition-colors" aria-label="GitHub">
                      <Github size={20} />
                    </a>
                    <a href={project.live} className="text-gray-400 hover:text-white transition-colors" aria-label="Live Demo">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
                  {project.tech.map(tech => (
                    <span key={tech} className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Hover effect bottom bar */}
              <div className="h-1 w-full bg-primary/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
