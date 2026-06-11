"use client";
import { motion } from "framer-motion";
import { GraduationCap, Code2, BrainCircuit, Rocket } from "lucide-react";

const timeline = [
  {
    icon: <GraduationCap className="w-6 h-6 text-primary" />,
    title: "The Civil Engineering Foundation",
    subtitle: "Delhi Technological University (DTU)",
    description: "Started my journey building physical infrastructure. Learned structural analysis, problem-solving, and managing complex systems. Currently in my 6th/7th semester.",
  },
  {
    icon: <Code2 className="w-6 h-6 text-primary" />,
    title: "Discovering Code & Data",
    subtitle: "The Pivot",
    description: "Realized that the most scalable infrastructure is built with code. Transitioned from analyzing concrete structures to analyzing data structures and algorithms.",
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-primary" />,
    title: "Falling in love with AI",
    subtitle: "Deep Learning & RL",
    description: "Built my first neural network and got hooked. Dived deep into PyTorch, Transformers, and Reinforcement Learning to build intelligent agents.",
  },
  {
    icon: <Rocket className="w-6 h-6 text-primary" />,
    title: "Building Production Systems",
    subtitle: "Current Focus",
    description: "Now focused on RAG systems, MLOps, and Agentic AI. Building end-to-end full stack AI applications that solve real-world problems.",
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container px-4 md:px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            From Concrete to <span className="text-primary">Compute</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My journey isn't a straight line. It's a calculated pivot from Civil Engineering to Artificial Intelligence.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:block md:w-1/2" />
                
                <div className="absolute left-0 md:left-1/2 w-8 h-8 bg-background border-2 border-primary rounded-full flex items-center justify-center translate-x-0 md:-translate-x-1/2 mt-1 md:mt-0 z-10 shadow-[0_0_15px_rgba(27,195,150,0.3)]">
                  <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                </div>

                <div className="ml-12 md:ml-0 md:w-1/2 flex flex-col p-6 rounded-2xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-colors hover:shadow-[0_0_30px_rgba(27,195,150,0.05)]">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                      <span className="text-sm font-medium text-primary">{item.subtitle}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
