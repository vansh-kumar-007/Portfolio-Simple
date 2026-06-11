"use client";
import { motion } from "framer-motion";
import { GraduationCap, Code, Trophy, Briefcase, Brain } from "lucide-react";

export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
  type: "education" | "project" | "skill" | "achievement" | "experience";
  tags?: string[];
};

export const timelineEvents: TimelineEvent[] = [
  {
    year: "2023",
    title: "Started B.Tech at DTU",
    description: "Began Civil Engineering at Delhi Technological University with curiosity for technology.",
    type: "education",
    tags: ["DTU", "Civil Engineering"],
  },
  {
    year: "2023",
    title: "Discovered AI/ML",
    description:
      "Joined NeuralAI Society — first exposure to machine learning, deep learning, and Python ecosystems.",
    type: "skill",
    tags: ["Python", "NeuralAI Society"],
  },
  {
    year: "2023",
    title: "First ML Projects",
    description: "Built spam classifier and foundational data science projects with end-to-end pipelines.",
    type: "project",
    tags: ["Scikit-learn", "NLP"],
  },
  {
    year: "2024",
    title: "Face Recognition System",
    description: "Deployed production FaceNet system with FastAPI + Streamlit on cloud infrastructure.",
    type: "project",
    tags: ["Computer Vision", "FaceNet", "FastAPI"],
  },
  {
    year: "2024",
    title: "GrabHack — Top 100",
    description: "Qualified multiple rounds and ranked Top 100 among 4,000+ teams nationally.",
    type: "achievement",
    tags: ["Hackathon", "Top 100"],
  },
  {
    year: "2024",
    title: "CyberArena RL",
    description: "Built multi-agent DQN cybersecurity simulation with full-stack deployment.",
    type: "project",
    tags: ["PyTorch", "DQN", "React"],
  },
  {
    year: "2024",
    title: "Co-Head PR, Sports Council",
    description: "Leadership role managing communications for DTU Sports Council.",
    type: "experience",
    tags: ["Leadership", "DTU"],
  },
  {
    year: "2025",
    title: "DTU Academic Intelligence",
    description: "Started AI platform with RAG, analytics, and automated result monitoring.",
    type: "project",
    tags: ["RAG", "LangChain", "FastAPI"],
  },
  {
    year: "2025",
    title: "Project Nova",
    description: "Alternative credit scoring with fairness analysis and synthetic data generation.",
    type: "project",
    tags: ["XGBoost", "Fairness ML"],
  },
  {
    year: "2026",
    title: "Portfolio & Agentic AI",
    description: "Deep diving into RAG systems, agentic AI, MLOps, and full-stack AI applications.",
    type: "skill",
    tags: ["RAG", "Agentic AI", "MLOps"],
  },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case "education": return <GraduationCap className="w-5 h-5 text-blue-500" />;
    case "project": return <Code className="w-5 h-5 text-primary" />;
    case "achievement": return <Trophy className="w-5 h-5 text-amber-500" />;
    case "experience": return <Briefcase className="w-5 h-5 text-purple-500" />;
    case "skill": return <Brain className="w-5 h-5 text-pink-500" />;
    default: return <div className="w-3 h-3 rounded-full bg-primary" />;
  }
};

export default function ExperienceTimeline() {
  return (
    <section id="timeline" className="py-24 relative overflow-hidden bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            My <span className="text-primary">Journey</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            A timeline of my learning, building, and exploring in AI and software engineering.
          </motion.p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

          <div className="space-y-12">
            {timelineEvents.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:block md:w-1/2" />

                <div className="absolute left-0 md:left-1/2 w-10 h-10 bg-background border border-border/50 rounded-full flex items-center justify-center translate-x-[-12px] md:-translate-x-1/2 mt-1 md:mt-0 z-10 shadow-sm">
                  {getTypeIcon(event.type)}
                </div>

                <div className="ml-12 md:ml-0 md:w-1/2 flex flex-col p-6 rounded-2xl bg-muted/20 border border-border/50 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">
                      {event.year}
                    </span>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
                    {event.description}
                  </p>
                  {event.tags && (
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {event.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-xs font-medium text-muted-foreground bg-background px-2 py-1 rounded-md border border-border/50">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
