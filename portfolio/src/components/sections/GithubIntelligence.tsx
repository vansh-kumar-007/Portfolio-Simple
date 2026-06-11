"use client";
import { motion } from "framer-motion";
import { Activity, GitBranch, Code2 } from "lucide-react";

export default function GithubIntelligence() {
  const username = "vansh-kumar-007";
  
  // Custom colors for github stats to match the mint green theme
  // background: transparent, title: primary (10b981), text: muted-foreground (9ca3af), icon: primary (10b981)
  const statsUrl = `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&bg_color=00000000&title_color=10b981&icon_color=10b981&text_color=9ca3af&hide_border=true&count_private=true`;
  
  const topLangsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&bg_color=00000000&title_color=10b981&text_color=9ca3af&hide_border=true`;
  
  // We can use an activity heatmap
  const heatmapUrl = `https://ghchart.rshah.org/10b981/${username}`;

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            GitHub <span className="text-primary">Intelligence</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Live metrics from my open-source contributions and active repositories.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Stats Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/2 p-6 rounded-3xl bg-muted/20 border border-border/50 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Contribution Stats</h3>
            </div>
            <div className="w-full overflow-hidden rounded-xl bg-background border border-border/50 p-4 flex items-center justify-center min-h-[220px]">
              {/* Using native img tag for external API generated SVG to avoid next/image domain constraints */}
              <img src={statsUrl} alt="GitHub Stats" className="w-full h-auto object-contain max-h-[180px]" />
            </div>
          </motion.div>

          {/* Languages Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full lg:w-1/2 p-6 rounded-3xl bg-muted/20 border border-border/50 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Top Languages</h3>
            </div>
            <div className="w-full overflow-hidden rounded-xl bg-background border border-border/50 p-4 flex items-center justify-center min-h-[220px]">
              <img src={topLangsUrl} alt="Top Languages" className="w-full h-auto object-contain max-h-[180px]" />
            </div>
          </motion.div>
        </div>

        {/* Heatmap Row */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 p-6 rounded-3xl bg-muted/20 border border-border/50 shadow-sm w-full"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-xl">
              <GitBranch className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">Activity Heatmap</h3>
          </div>
          <div className="w-full overflow-x-auto rounded-xl bg-background border border-border/50 p-6 flex justify-center scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
            <img src={heatmapUrl} alt="GitHub Heatmap" className="min-w-[700px] h-auto object-contain opacity-90 filter brightness-125" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
