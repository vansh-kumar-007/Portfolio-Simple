"use client";

import { useState } from "react";
import { Mail, Send, Download, FileText, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaKaggle, FaTwitter, FaMedium } from "react-icons/fa6";

const socialLinks = [
  { icon: Mail, href: "mailto:vanshkumar.fds@gmail.com", label: "Email" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/vanshkumar007/", label: "LinkedIn" },
  { icon: FaGithub, href: "https://github.com/vansh-kumar-007", label: "GitHub" },
  { icon: FaTwitter, href: "https://twitter.com/vanshkumar007", label: "Twitter" },
];

export default function ContactMe() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("https://formsubmit.co/ajax/vanshkumar.fds@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio contact from ${form.name}`,
          _captcha: "false",
        }),
      });

      const data = await res.json();

      if (res.ok && data.success === "true") {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact-form" className="relative py-24 bg-muted/10 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Let's <span className="text-primary">Build Something</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Interested in collaborating or hiring? I'd love to hear from you.
          </motion.p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          
          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[2rem] bg-background border border-border/50 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-border/50 bg-muted/30 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-border/50 bg-muted/30 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-border/50 bg-muted/30 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground"
                  placeholder="Tell me about the opportunity..."
                />
              </div>
              <button 
                type="submit" 
                disabled={status === "loading"} 
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
              >
                <Send className="h-4 w-4" />
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
              
              {status === "success" && (
                <p className="text-center text-sm font-medium text-primary mt-4">
                  Message sent! I'll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-center text-sm font-medium text-red-500 mt-4">
                  Something went wrong. Please email me directly at vanshkumar.fds@gmail.com
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Details Side */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-[2rem] bg-background border border-border/50 shadow-xl"
            >
              <h3 className="text-xl font-bold text-foreground">Connect</h3>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-border/50 bg-muted/20 p-4 transition-colors hover:border-primary/30 hover:bg-primary/5"
                  >
                    <link.icon className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">{link.label}</span>
                  </a>
                ))}
              </div>
              <p className="mt-6 text-sm text-muted-foreground">vanshkumar.fds@gmail.com</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-[2rem] bg-background border border-border/50 shadow-xl"
            >
              <h3 className="text-xl font-bold text-foreground">Resume</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Download my full resume or view it in browser.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://drive.google.com/file/d/1vc8k-10CN6itqUgvH80RaZ14umBLG8p-/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                  <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-sm font-semibold transition-colors border border-border/50">
                    <FileText className="h-4 w-4 text-primary" /> View Resume
                  </button>
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 rounded-[2rem] bg-background border border-border/50 shadow-xl"
            >
              <h3 className="text-xl font-bold text-foreground">Also Find Me On</h3>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
                <a href="https://leetcode.com/u/vanshkumar007/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors">
                  LeetCode <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-muted-foreground">·</span>
                <a href="https://www.kaggle.com/vanshkumar007" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors">
                  <FaKaggle className="w-3.5 h-3.5" /> Kaggle <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-muted-foreground">·</span>
                <a href="https://medium.com/@vanshkumar007" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors">
                  <FaMedium className="w-3.5 h-3.5" /> Medium <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
