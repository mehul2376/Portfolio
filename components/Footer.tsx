import { Github, Linkedin, Mail, MapPin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#020202] pt-16 pb-8 overflow-hidden">
      {/* Subtle neon line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <span className="font-bold text-2xl tracking-tight text-white">
              Mehul<span className="text-primary">.AI</span>
            </span>
            <p className="text-gray-400 text-sm max-w-xs">
              AI/ML Engineer Portfolio. Building intelligent machine learning solutions and AI-powered applications.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h3 className="text-white font-semibold text-lg">Quick Links</h3>
            <div className="flex flex-col space-y-2 text-sm text-gray-400">
              <a href="#home" className="hover:text-primary transition-colors">Home</a>
              <a href="#about" className="hover:text-primary transition-colors">About</a>
              <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
              <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h3 className="text-white font-semibold text-lg">Connect</h3>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <Mail size={16} className="text-primary" />
              <span>mehulkumar21558@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <MapPin size={16} className="text-primary" />
              <span>Abu Road, Rajasthan, India</span>
            </div>
            <div className="flex space-x-4 pt-2">
              <a href="https://github.com/mehul2376" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-2 glass-card hover:border-primary/50">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/mehul-kumar-195939289/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-2 glass-card hover:border-primary/50">
                <Linkedin size={20} />
              </a>
              <a href="https://x.com/MehulKumar23456" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-2 glass-card hover:border-primary/50">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Mehul Kumar. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <span className="text-white font-medium">Next.js</span>, <span className="text-blue-400 font-medium">React</span>, <span className="text-teal-400 font-medium">Tailwind CSS</span>, and <span className="text-purple-400 font-medium">Three.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
