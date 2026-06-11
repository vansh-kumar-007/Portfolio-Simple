import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";

import About from "@/components/sections/About";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <Hero />
      <About />
      {/* 
      <SkillsGalaxy />
      <ProjectShowcase />
      <AiLab />
      <ExperienceTimeline />
      <StatsDashboard />
      <GithubIntelligence />
      <RecruiterSection />
      <Contact />
      */}
    </main>
  );
}
