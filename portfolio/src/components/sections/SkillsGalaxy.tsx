"use client";
import { motion } from "framer-motion";

const skillCategories = [
  {
    name: "AI & Deep Learning",
    skills: ["PyTorch", "TensorFlow", "Reinforcement Learning", "Computer Vision", "RAG Systems", "LLM Integration", "Agentic AI"]
  },
  {
    name: "Data Science & ML",
    skills: ["Python", "Scikit-Learn", "XGBoost", "Pandas", "NumPy", "Feature Engineering", "Data Analysis", "Jupyter"]
  },
  {
    name: "Software & MLOps",
    skills: ["FastAPI", "Streamlit", "Next.js", "SQL", "Git", "Linux (Ubuntu)", "ML Pipelines", "Deployment"]
  }
];

// Helper to generate a random delay for the floating animation
const getRandomDelay = () => Math.random() * 2;

export default function SkillsGalaxy() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-muted/30 border-y border-border/50">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Technical <span className="text-primary">Ecosystem</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The languages, frameworks, and tools I use to build intelligent systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-[0_0_40px_rgba(27,195,150,0.05)] transition-all duration-500"
            >
              <h3 className="text-xl font-bold mb-6 text-foreground/90">{category.name}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: getRandomDelay(),
                    }}
                  >
                    <motion.span
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 shadow-sm cursor-default"
                    >
                      {skill}
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
