"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Github, Linkedin, Twitter } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const email = "mehulkumar21558@gmail.com";
  const locationLink = "https://www.google.com/maps/search/?api=1&query=Abu+Road+Rajasthan+India";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const id = e.target.id as keyof typeof formData;
    setFormData({
      ...formData,
      [id]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent("Portfolio Contact Message");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-primary">Touch</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent mx-auto rounded-full mb-6" />

          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            I am open to AI/ML internships, beginner-friendly research projects,
            project collaboration, and learning opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Email Click */}
            <a
              href={`mailto:${email}`}
              className="glass-card p-8 group hover:border-primary/50 transition-colors block cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">Email Me</h3>
                  <p className="text-gray-400 group-hover:text-primary transition-colors">
                    {email}
                  </p>
                </div>
              </div>
            </a>

            {/* Location Click */}
            <a
              href={locationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-8 group hover:border-primary/50 transition-colors block cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">Location</h3>
                  <p className="text-gray-400 group-hover:text-primary transition-colors">
                    Abu Road, Rajasthan, India
                  </p>
                </div>
              </div>
            </a>

            {/* Social Links — icon-only pill, expands right on hover */}
            <div className="flex gap-4 flex-wrap">
              {[
                {
                  href: "https://www.linkedin.com/in/mehul-kumar-195939289/",
                  Icon: Linkedin,
                  label: "LinkedIn",
                  expandedWidth: 130,
                },
                {
                  href: "https://github.com/mehul2376",
                  Icon: Github,
                  label: "GitHub",
                  expandedWidth: 115,
                },
                {
                  href: "https://x.com/MehulKumar23456",
                  Icon: Twitter,
                  label: "Twitter",
                  expandedWidth: 115,
                },
              ].map(({ href, Icon, label, expandedWidth }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    overflow: "hidden",
                    height: "48px",
                    width: "48px",
                    paddingLeft: "14px",
                    paddingRight: "14px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.04)",
                    backdropFilter: "blur(10px)",
                    color: "#9ca3af",
                    cursor: "pointer",
                    textDecoration: "none",
                    transition: "width 0.35s ease, border-color 0.3s, color 0.3s, box-shadow 0.3s",
                    whiteSpace: "nowrap",
                    pointerEvents: "auto",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.width = `${expandedWidth}px`;
                    el.style.borderColor = "rgba(0,210,255,0.4)";
                    el.style.color = "#ffffff";
                    el.style.boxShadow = "0 0 12px rgba(0,210,255,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.width = "48px";
                    el.style.borderColor = "rgba(255,255,255,0.08)";
                    el.style.color = "#9ca3af";
                    el.style.boxShadow = "none";
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap" }}>
                    <Icon size={20} style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: "14px", fontWeight: 500 }}>{label}</span>
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 lg:p-10"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="How can we work together?"
                />
              </div>

              <button
                type="submit"
                className="w-full group relative px-6 py-4 bg-primary text-black font-semibold rounded-lg overflow-hidden transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,210,255,0.3)] cursor-pointer"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <span className="relative z-10">Send Message</span>
                <Send
                  size={20}
                  className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
