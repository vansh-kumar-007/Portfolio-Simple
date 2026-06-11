"use client";
import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, X, ChevronRight, Code, PlaySquare, Server } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaKaggle } from "react-icons/fa6";
import React from "react";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  problem: string;
  solution: string;
  results: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  architecture: string;
  github: string;
  liveDemo?: string;
  apiDocs?: string;
  streamlit?: string;
  video?: string;
  kaggle?: string;
  screenshots: string[];
  thumbnail: string;
};

export const projects: Project[] = [
  {
    id: "cyber-arena",
    title: "CyberArena RL",
    subtitle: "Multi-Agent Reinforcement Learning for Adversarial Cybersecurity",
    category: "Reinforcement Learning",
    featured: true,
    problem:
      "Cybersecurity is an adversarial arms race — static rule-based defenses fail against evolving attack strategies. How can autonomous agents learn to attack and defend without hardcoded rules?",
    solution:
      "Built a full-stack multi-agent RL simulation where Red Team (attacker) and Blue Team (defender) DQN agents co-evolve in a pixel-art network environment. Deployed with React frontend, FastAPI backend, and Streamlit analytics dashboard.",
    results: [
      "Emergent attack/defense strategies from pure interaction",
      "Live gameplay powered by real PyTorch DQN models",
      "12 attack types × 12 defense types in network simulation",
      "Full production deployment across Vercel, Render, and Streamlit Cloud",
    ],
    metrics: [
      { label: "DQN Architecture", value: "29→128→128→12" },
      { label: "Attack Types", value: "12" },
      { label: "Defense Types", value: "12" },
      { label: "Deployment", value: "3 Platforms" },
    ],
    techStack: ["Python", "PyTorch", "DQN", "React", "FastAPI", "Streamlit", "NumPy"],
    architecture:
      "React Game (Vercel) → FastAPI Backend (Render) → Python RL Engine (DQN Attacker + DQN Defender + Network Environment) → Streamlit Dashboard",
    github: "https://github.com/vansh-kumar-007/cyber_arena-",
    liveDemo: "https://cyber-arena-delta.vercel.app/",
    apiDocs: "https://cyberarena-api.onrender.com/docs",
    streamlit: "https://cyber-arena.streamlit.app/",
    screenshots: [
      "/projects/cyber-arena/game_running.png",
      "/projects/cyber-arena/neural_network.png",
      "/projects/cyber-arena/game_over.png",
      "/projects/cyber-arena/dashboard.png",
      "/projects/cyber-arena/arsenal.png",
      "/projects/cyber-arena/logs_viewer.png",
    ],
    thumbnail: "/projects/cyber-arena/game_running.png",
  },
  {
    id: "face-recognition",
    title: "Face Recognition System",
    subtitle: "Real-Time Detection with FaceNet & Production API",
    category: "Computer Vision",
    featured: true,
    problem:
      "Organizations need reliable face recognition that can be extended dynamically — adding/removing identities without retraining from scratch.",
    solution:
      "Production-ready face recognition using FaceNet embeddings with MTCNN detection. Built FastAPI backend for inference and Streamlit UI for interaction, deployed on Render and Streamlit Cloud.",
    results: [
      "512-dimensional FaceNet embeddings with cosine similarity matching",
      "Dynamic person add/delete via REST API",
      "Perfect classification metrics on test set",
      "End-to-end cloud deployment with Swagger docs",
    ],
    metrics: [
      { label: "Accuracy", value: "100%" },
      { label: "Embedding Dim", value: "512" },
      { label: "Model", value: "FaceNet" },
      { label: "API Endpoints", value: "4" },
    ],
    techStack: ["Python", "FaceNet", "MTCNN", "FastAPI", "Streamlit", "OpenCV", "PyTorch"],
    architecture: "Streamlit UI → FastAPI Backend → FaceNet Model → Embedding Database → Prediction",
    github: "https://github.com/vansh-kumar-007/face-detection-app",
    liveDemo: "https://face-detection-app-x5aaubnswbi83pbpplxp3v.streamlit.app/",
    apiDocs: "https://face-detection-app-wgm4.onrender.com/docs",
    video: "https://www.youtube.com/watch?v=MllYlmUcvk0",
    screenshots: [
      "/projects/face-detection/predict.png",
      "/projects/face-detection/api_overview.png",
      "/projects/face-detection/add_person.png",
      "/projects/face-detection/list_people.png",
    ],
    thumbnail: "/projects/face-detection/predict.png",
  },
  {
    id: "dtu-academic",
    title: "DTU Academic Intelligence",
    subtitle: "AI-Powered Examination Ecosystem Analytics",
    category: "Full Stack AI",
    featured: true,
    problem:
      "DTU students lack centralized, intelligent access to examination results, trends, and predictive insights across sessions and branches.",
    solution:
      "Building an AI-powered platform with automated result monitoring, analytics dashboards, RAG-based student assistant, and prediction of result declaration dates using FastAPI, Next.js, PostgreSQL, and Qdrant.",
    results: [
      "Automated result scraping and monitoring pipeline",
      "RAG-based AI assistant for student queries",
      "Analytics dashboard with historical trends",
      "Email and Telegram notification system (planned)",
    ],
    metrics: [
      { label: "Stack", value: "FastAPI + Next.js" },
      { label: "Vector DB", value: "Qdrant" },
      { label: "AI Layer", value: "LangChain" },
      { label: "Status", value: "Active Dev" },
    ],
    techStack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Qdrant", "LangChain", "BeautifulSoup"],
    architecture:
      "Next.js Frontend → FastAPI Backend → PostgreSQL + Qdrant Vector DB → LangChain RAG Pipeline → Scraping Engine",
    github: "https://github.com/vansh-kumar-007/dtu-academic-intelligence",
    screenshots: [
      "/projects/dtu-academic/homepage.png",
      "/projects/dtu-academic/cover.png",
    ],
    thumbnail: "/projects/dtu-academic/cover.png",
  },
  {
    id: "spam-classifier",
    title: "Spam Classifier",
    subtitle: "Production ML Pipeline for SMS/Email Classification",
    category: "Machine Learning",
    featured: true,
    problem:
      "Spam detection requires high precision to avoid false positives — legitimate messages marked as spam cause real harm to users.",
    solution:
      "End-to-end ML pipeline with TF-IDF + SVM after comparing Naive Bayes, Logistic Regression, and SVM. Deployed with FastAPI REST API and Streamlit frontend.",
    results: [
      "98% accuracy with 100% precision on test set",
      "Reusable preprocessing pipeline shared between training and API",
      "Live deployment with interactive Swagger documentation",
      "Confidence scores returned with every prediction",
    ],
    metrics: [
      { label: "Accuracy", value: "98%" },
      { label: "F1 Score", value: "0.93" },
      { label: "Dataset", value: "5,500+" },
      { label: "Model", value: "SVM + TF-IDF" },
    ],
    techStack: ["Python", "Scikit-learn", "NLTK", "FastAPI", "Streamlit", "TF-IDF"],
    architecture: "Streamlit UI → FastAPI Backend → SVM Model + TF-IDF Vectorizer",
    github: "https://github.com/vansh-kumar-007/Spam-Classifier",
    liveDemo: "https://spam-classifier-a4i5b83fnzxtpe8nwsqefy.streamlit.app/",
    apiDocs: "https://spam-classifier-ps0y.onrender.com/docs",
    screenshots: [
      "/projects/spam-classifier/ui.png",
      "/projects/spam-classifier/api_home.png",
      "/projects/spam-classifier/api_predict.png",
    ],
    thumbnail: "/projects/spam-classifier/ui.png",
  },
  {
    id: "project-nova",
    title: "Project Nova",
    subtitle: "Alternative Credit Scoring with Fairness Analysis",
    category: "Data Science",
    featured: false,
    problem:
      "Platform partners need fair, explainable credit scoring beyond traditional financial history — using activity signals like earnings, ratings, and trip patterns.",
    solution:
      "End-to-end ML pipeline generating 10,000+ synthetic partner records, training Linear/RandomForest/XGBoost models for Nova Score prediction with fairness metrics and mitigation strategies.",
    results: [
      "Synthetic dataset with 15+ behavioral features",
      "Multiple baseline models compared systematically",
      "Fairness analysis with mitigation applied",
      "Modular pipeline architecture for reproducibility",
    ],
    metrics: [
      { label: "Records", value: "10,000+" },
      { label: "Features", value: "15+" },
      { label: "Models", value: "3 Baselines" },
      { label: "Target", value: "Nova Score" },
    ],
    techStack: ["Python", "Pandas", "Scikit-learn", "XGBoost", "Jupyter", "Fairness Analysis", "Next.js"],
    architecture: "Data Generation → EDA → Feature Engineering → Model Training → Fairness Evaluation → Nova Score Dashboard (Vercel)",
    github: "https://github.com/vansh-kumar-007/project-nova",
    liveDemo: "https://nova-gig-score.vercel.app/",
    screenshots: [
      "/projects/project-nova/home.png",
      "/projects/project-nova/understanding.png",
      "/projects/project-nova/cover.png",
    ],
    thumbnail: "/projects/project-nova/cover.png",
  },
  {
    id: "college-analytics",
    title: "DTU Placements Analytics",
    subtitle: "Branch-wise CTC & Placement Statistics (2019–2025)",
    category: "Data Science",
    featured: true,
    problem:
      "No clean, structured DTU placement dataset existed publicly — students and researchers couldn't compare branch-wise placement trends, CTC growth, or program performance across academic years.",
    solution:
      "Built a Python scraping pipeline to extract official placement data from DTU's Training & Placement Cell (tnp.dtu.ac.in), structured 6 years of branch-wise statistics, and published the dataset on Kaggle with interactive dashboards.",
    results: [
      "192-row structured dataset covering 6 academic years (2019–2025)",
      "Branch-wise breakdown across B.Tech, M.Tech, and MBA programs",
      "Published on Kaggle — first clean DTU placement dataset of its kind",
      "Dashboards for salary growth, branch comparison, and outcome research",
    ],
    metrics: [
      { label: "Academic Years", value: "6" },
      { label: "Dataset Rows", value: "192" },
      { label: "Programs", value: "B.Tech+MBA" },
      { label: "Platform", value: "Kaggle" },
    ],
    techStack: ["Python", "Web Scraping", "Pandas", "Kaggle", "Data Visualization", "PDF Parsing"],
    architecture:
      "DTU T&P Website Scraping → Data Cleaning & Structuring → CSV Dataset → Kaggle Publication → Analytics Dashboards & Visualizations",
    github: "https://www.kaggle.com/datasets/vanshkumar007/dtu-placements-2019-2025",
    kaggle: "https://www.kaggle.com/datasets/vanshkumar007/dtu-placements-2019-2025",
    liveDemo: "https://www.kaggle.com/datasets/vanshkumar007/dtu-placements-2019-2025",
    screenshots: [
      "/projects/placement-analytics/activity.png",
      "/projects/placement-analytics/dataset.png",
      "/projects/placement-analytics/cover.png",
    ],
    thumbnail: "/projects/placement-analytics/cover.png",
  },
];

function TiltCard({ project, onClick }: { project: Project; onClick: () => void }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="relative flex flex-col justify-end h-[420px] rounded-[2rem] overflow-hidden cursor-pointer group shadow-lg hover:shadow-2xl transition-all duration-500 bg-muted/20"
    >
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={project.thumbnail} 
          alt={project.title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div style={{ transform: "translateZ(50px)" }} className="relative z-10 p-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary border border-primary/20 backdrop-blur-md">
            {project.category}
          </span>
        </div>
        <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors text-foreground">{project.title}</h3>
        <p className="text-muted-foreground line-clamp-2 text-sm mb-6">
          {project.subtitle}
        </p>

        {/* Mini metrics bar */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {project.metrics.slice(0, 2).map((m, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-xs text-muted-foreground">{m.label}</span>
              <span className="text-sm font-semibold text-foreground">{m.value}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center text-primary font-medium text-sm group-hover:translate-x-2 transition-transform">
          View Details <ChevronRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-full overflow-y-auto bg-background border border-border/50 rounded-3xl shadow-2xl flex flex-col md:flex-row"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-background/50 backdrop-blur-md border border-border hover:bg-muted text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column - Image & Quick Links */}
        <div className="w-full md:w-2/5 relative min-h-[300px] md:min-h-full bg-muted/20 border-r border-border/50 flex flex-col">
          <div className="relative flex-1 p-6 flex items-center justify-center">
            <div className="absolute inset-0 z-0">
               <Image 
                src={project.thumbnail} 
                alt={project.title} 
                fill 
                className="object-cover opacity-30"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90" />
            </div>
            <div className="relative z-10 w-full rounded-xl overflow-hidden shadow-2xl border border-border/50 aspect-video">
              <Image 
                src={project.screenshots[0] || project.thumbnail} 
                alt="Screenshot" 
                fill 
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
          
          <div className="p-6 relative z-10 bg-background/50 backdrop-blur-md">
            <h4 className="font-semibold text-sm mb-3 uppercase tracking-wider text-muted-foreground">Tech Stack</h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech, i) => (
                <span key={i} className="px-2.5 py-1 text-xs font-medium rounded-md bg-muted text-foreground border border-border/50">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              {project.liveDemo && (
                <Link href={project.liveDemo} target="_blank" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
                  <PlaySquare className="w-4 h-4" /> Live Demo
                </Link>
              )}
              {project.github && (
                <Link href={project.github} target="_blank" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-medium transition-colors border border-border/50">
                  <FaGithub className="w-4 h-4" /> View Source
                </Link>
              )}
              <div className="grid grid-cols-2 gap-3 mt-2">
                {project.apiDocs && (
                  <Link href={project.apiDocs} target="_blank" className="flex items-center justify-center gap-2 py-2 rounded-lg bg-background hover:bg-muted text-xs font-medium transition-colors border border-border">
                    <Server className="w-3.5 h-3.5" /> API Docs
                  </Link>
                )}
                {project.kaggle && (
                  <Link href={project.kaggle} target="_blank" className="flex items-center justify-center gap-2 py-2 rounded-lg bg-background hover:bg-muted text-xs font-medium transition-colors border border-border">
                    <FaKaggle className="w-3.5 h-3.5" /> Kaggle
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="w-full md:w-3/5 p-6 md:p-10 space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
                {project.category}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">{project.title}</h2>
            <p className="text-lg text-primary font-medium">{project.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-border/50">
            {project.metrics.map((m, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{m.label}</span>
                <span className="text-lg font-bold text-foreground">{m.value}</span>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-lg flex items-center gap-2 mb-3">
                 The Problem
              </h4>
              <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg flex items-center gap-2 mb-3">
                 The Solution
              </h4>
              <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-3">Key Results</h4>
              <ul className="space-y-2">
                {project.results.map((r, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-muted/30 border border-border/50">
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-2 text-primary">Architecture Flow</h4>
              <p className="text-sm text-muted-foreground font-mono leading-relaxed">{project.architecture}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Prevent scrolling when modal is open
  React.useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Featured <span className="text-primary">Projects</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            A deep dive into the systems I've built, the problems they solve, and their architectural flow.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: "1000px" }}>
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <TiltCard project={project} onClick={() => setSelectedProject(project)} />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
}
