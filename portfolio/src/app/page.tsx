import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";

import About from "@/components/sections/About";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import SkillsGalaxy from "@/components/sections/SkillsGalaxy";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
import LiveHealth from "@/components/sections/LiveHealth";
import StatsDashboard from "@/components/sections/StatsDashboard";
import GithubIntelligence from "@/components/sections/GithubIntelligence";
import Certifications from "@/components/sections/Certifications";
import RecruiterPitch from "@/components/sections/RecruiterPitch";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <Hero />
      <About />
      <ExperienceTimeline />
      <SkillsGalaxy />
      <ProjectShowcase />
      <LiveHealth />
      <StatsDashboard />
      <GithubIntelligence />
      <Certifications />
      <RecruiterPitch />
      {/* 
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
