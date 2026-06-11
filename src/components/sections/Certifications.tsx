"use client";
import { motion } from "framer-motion";
import { Award, ExternalLink, FileText } from "lucide-react";
import Link from "next/link";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  file: string;
  category: "ai" | "engineering" | "design" | "other";
};

export const certifications: Certification[] = [
  {
    id: "python",
    title: "Certificate of Excellence in Python Course",
    issuer: "Scaler",
    file: "/certificates/Certificate-of-Excellence-in-Python-Course.png",
    category: "ai",
  },
  {
    id: "cpp",
    title: "Certificate of Excellence in C++ Course",
    issuer: "Scaler",
    file: "/certificates/Certificate-of-Excellence-in-Cpp-Course.png",
    category: "engineering",
  },
  {
    id: "ml-stackoverflow",
    title: "Predicting Tags for StackOverflow using Machine Learning",
    issuer: "Scaler",
    file: "/certificates/Certificate-of-Excellence-in-Predicting-Tags-For-Stackoverflow-using-Machine-Learning.png",
    category: "ai",
  },
  {
    id: "coding-essentials",
    title: "Coding Essentials & Logic Building",
    issuer: "Scaler",
    file: "/certificates/Certificate-of-Excellence-in-Coding-Essentials-Logic-Building.png",
    category: "engineering",
  },
  {
    id: "cyber-security",
    title: "Certificate of Excellence in Cyber Security",
    issuer: "Credly",
    file: "/certificates/Certificate-of-Excellence-in-Cyber-Security.pdf",
    category: "ai",
  },
  {
    id: "instagram-design",
    title: "Instagram System Design Course",
    issuer: "Scaler",
    file: "/certificates/Certificate-of-Excellence-in-Instagram-System-Design-Course.png",
    category: "engineering",
  },
  {
    id: "revit-mep",
    title: "Revit MEP Essentials for Beginners",
    issuer: "SourceCAD",
    file: "/certificates/revit-mep-essentials-for-beginners-certificate.pdf",
    category: "design",
  },
  {
    id: "sketchup",
    title: "SketchUp Fundamentals (Desktop)",
    issuer: "Trimble",
    file: "/certificates/Certificate-Of-Achievement-in-SketchUp-Fundamentals-Desktop-.pdf",
    category: "design",
  },
  {
    id: "robot-structural",
    title: "Robot Structural Analysis Essentials",
    issuer: "Autodesk",
    file: "/certificates/Certificate-Of-Excellence-in-Robots-structural-analysis-essentials-course.pdf",
    category: "engineering",
  },
  {
    id: "architecture",
    title: "Architecture Building from Reference",
    issuer: "Professional Development",
    file: "/certificates/Certificate-of-achievement-in-Architecture-Building-from-Refrence.pdf",
    category: "design",
  },
  {
    id: "jmes-internship",
    title: "Internship Certificate — JMES",
    issuer: "JMES",
    file: "/certificates/Certificate-of-internship-with-JMES.pdf",
    category: "other",
  },
];

const getCategoryColor = (category: string) => {
  switch (category) {
    case "ai": return "bg-primary/20 text-primary border-primary/30";
    case "engineering": return "bg-blue-500/20 text-blue-500 border-blue-500/30";
    case "design": return "bg-pink-500/20 text-pink-500 border-pink-500/30";
    default: return "bg-muted text-muted-foreground border-border";
  }
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Licenses & <span className="text-primary">Certifications</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Continuous learning and professional development across software engineering, AI, and design.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => {
            const isPdf = cert.file.endsWith('.pdf');
            
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <a 
                  href={cert.file} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full p-6 rounded-2xl bg-muted/20 border border-border/50 shadow-sm hover:shadow-md hover:border-primary/40 transition-all flex flex-col relative overflow-hidden"
                >
                  {/* Subtle Background Glow on Hover */}
                  <div className="absolute -inset-10 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-background rounded-xl border border-border shadow-sm group-hover:border-primary/30 transition-colors">
                        {isPdf ? (
                          <FileText className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                        ) : (
                          <Award className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                        )}
                      </div>
                      <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border ${getCategoryColor(cert.category)}`}>
                        {cert.category}
                      </span>
                    </div>
                    
                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                      {cert.title}
                    </h3>
                    
                    <p className="text-sm font-medium text-muted-foreground mt-auto">
                      Issued by <span className="text-foreground">{cert.issuer}</span>
                    </p>

                    <div className="mt-4 flex items-center text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                      View Credential <ExternalLink className="w-3 h-3 ml-1" />
                    </div>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
