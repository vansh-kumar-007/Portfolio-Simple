"use client";
import { motion } from "framer-motion";
import { CheckCircle, Mail, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa6";

const reasons = [
  { title: "I Love Building Things", description: "Whether it's a machine learning model, a computer vision system, or a full-stack application, I enjoy taking ideas from concept to completion." },
  { title: "I Learn Fast", description: "As a Civil Engineering student who moved into AI and software development, I've learned how to pick up new technologies quickly and apply them through projects." },
  { title: "I'm Just Getting Started", description: "Every project pushes me to learn something new. I'm always looking for opportunities to grow, contribute, and work on meaningful problems." }
];

export default function RecruiterPitch() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-muted/10 border-t border-border/50">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:items-center">
          
          {/* Left Side - The Pitch */}
          <div className="flex-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                Interested in building something <span className="text-primary">impactful?</span>
              </h2>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground leading-relaxed max-w-xl"
            >
              From AI and machine learning projects to real-world software applications, I enjoy solving challenging problems, learning new technologies, and turning ideas into reality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link href="mailto:vanshkumar.fds@gmail.com" className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
                <Mail className="w-4 h-4" /> Reach Out via Email
              </Link>
              <Link href="https://drive.google.com/file/d/1vc8k-10CN6itqUgvH80RaZ14umBLG8p-/view?usp=sharing" target="_blank" className="flex items-center gap-2 px-6 py-3 rounded-full bg-background border border-border/50 font-semibold hover:bg-muted transition-colors text-foreground">
                <FileText className="w-4 h-4 text-primary" /> View Resume
              </Link>
            </motion.div>
          </div>

          {/* Right Side - Why Hire */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-[2rem] bg-background border border-border/50 shadow-xl"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-foreground">
                Why Me? <ArrowRight className="w-5 h-5 text-primary" />
              </h3>
              
              <div className="space-y-6">
                {reasons.map((reason, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (idx * 0.1) }}
                    className="flex gap-4"
                  >
                    <div className="mt-1">
                      <CheckCircle className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{reason.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-between">
                <p className="text-sm font-medium text-primary">Open to Software Engineering, AI/ML, and Data Science roles.</p>
                <Link href="https://www.linkedin.com/in/vanshkumar007/" target="_blank" className="p-3 rounded-full bg-muted hover:bg-primary/20 text-foreground hover:text-primary transition-colors">
                  <FaLinkedin className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
