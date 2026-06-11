"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="pt-24 pb-12 relative overflow-hidden bg-background">
      <div className="container px-4 md:px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            How I Ended Up in <span className="text-primary">AI</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mx-auto font-light">
            I never planned on working in AI when I started college. But after discovering programming and machine learning, I found myself spending more time building projects than just studying them—and I've been hooked ever since.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
