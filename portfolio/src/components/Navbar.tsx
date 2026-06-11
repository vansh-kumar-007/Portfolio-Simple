"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-background/70 border-b border-border/50"
    >
      <Link href="/" className="text-xl font-bold tracking-tight">
        Vansh<span className="text-primary">.ai</span>
      </Link>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
        <Link href="#about" className="hover:text-foreground transition-colors">About</Link>
        <Link href="#skills" className="hover:text-foreground transition-colors">Skills</Link>
        <Link href="#projects" className="hover:text-foreground transition-colors">Projects</Link>
        <Link href="#contact" className="hover:text-foreground transition-colors">Contact</Link>
      </div>

      <div className="flex items-center gap-5">
        <Link href="https://github.com/vansh-kumar-007" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
          <Github className="w-5 h-5" />
        </Link>
        <Link href="https://www.linkedin.com/in/vanshkumar007/" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
          <Linkedin className="w-5 h-5" />
        </Link>
        <Link href="https://x.com/VanshKu64720678" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
          <Twitter className="w-5 h-5" />
        </Link>
      </div>
    </motion.nav>
  );
}
