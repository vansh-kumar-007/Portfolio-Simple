"use client";
import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

export const portfolioStats = [
  { label: "Projects Built", value: 15, suffix: "+" },
  { label: "GitHub Repositories", value: 28, suffix: "" },
  { label: "Technologies Learned", value: 35, suffix: "+" },
  { label: "Coding Hours", value: 2500, suffix: "+" },
  { label: "ML Models Trained", value: 20, suffix: "+" },
  { label: "Dataset Rows Processed", value: 50, suffix: "K+" },
] as const;

function AnimatedCounter({ value, suffix }: { value: number, suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    const end = value;
    const duration = 2000; // 2 seconds animation
    let startTime: number | null = null;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function (easeOutExpo)
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums font-bold text-4xl md:text-5xl text-foreground">
      {count}{suffix}
    </span>
  );
}

export default function StatsDashboard() {
  return (
    <section id="stats" className="py-24 relative overflow-hidden bg-muted/10 border-y border-border/50">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            By the <span className="text-primary">Numbers</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            A quantitative look at my journey in software engineering and data science.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {portfolioStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center p-8 rounded-3xl bg-background border border-border/50 shadow-sm hover:shadow-md hover:border-primary/30 transition-all text-center group"
            >
              <div className="text-primary/80 group-hover:text-primary transition-colors mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <span className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wide">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
