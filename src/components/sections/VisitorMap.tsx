"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { motion } from "framer-motion";
import { Globe2, Users } from "lucide-react";

// Map of ISO country codes to coordinates [latitude, longitude]
const COUNTRY_COORDS: Record<string, [number, number]> = {
  US: [37.0902, -95.7129],
  IN: [20.5937, 78.9629],
  GB: [55.3781, -3.4360],
  CA: [56.1304, -106.3468],
  AU: [-25.2744, 133.7751],
  DE: [51.1657, 10.4515],
  FR: [46.2276, 2.2137],
  JP: [36.2048, 138.2529],
  BR: [-14.2350, -51.9253],
  CN: [35.8617, 104.1954],
  RU: [61.5240, 105.3188],
  ZA: [-30.5595, 22.9375],
};

export default function VisitorMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  
  const [stats, setStats] = useState<{ total: number, topCountries: string[], counts: Record<string, number> }>({
    total: 0,
    topCountries: [],
    counts: {}
  });

  useEffect(() => {
    // Register visit
    fetch("/api/visitors", { method: "POST" })
      .then(() => fetch("/api/visitors"))
      .then(res => res.json())
      .then(data => {
        if (data.total !== undefined) {
          setStats(data);
        }
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    let phi = 0;

    if (!canvasRef.current) return;

    // Build markers from active countries
    const markers = Object.entries(stats.counts)
      .filter(([code]) => COUNTRY_COORDS[code] && code !== "Unknown")
      .map(([code, count]) => {
        const size = Math.min(0.1 + (count / Math.max(stats.total, 1)) * 0.1, 0.2); // max size 0.2
        return { location: COUNTRY_COORDS[code], size };
      });

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 1000, // Hardcoded to prevent resize observer issues on load
      height: 1000,
      phi: 0,
      theta: 0.3,
      dark: 1, // Full dark globe
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.1, 0.1, 0.1], // Dark gray matching dark mode
      markerColor: [0.06, 0.72, 0.50], // primary equivalent (Mint Green)
      glowColor: [0.05, 0.2, 0.1], // Subtle green glow
      markers: markers,
    });

    let reqId: number;
    const render = () => {
      if (!pointerInteracting.current) {
        phi += 0.005;
      }
      globe.update({ phi: phi + pointerInteractionMovement.current });
      reqId = requestAnimationFrame(render);
    };
    reqId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(reqId);
      globe.destroy();
    };
  }, [stats]);

  return (
    <section id="visitors" className="py-24 relative overflow-hidden bg-background border-y border-border/50">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Visitor <span className="text-primary">Analytics</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Live visitor map powered by Vercel Edge networking and Supabase.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="rounded-[2rem] border border-border/50 bg-muted/20 overflow-hidden shadow-sm"
        >
          <div className="grid lg:grid-cols-2">
            {/* Stats Panel */}
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:border-r lg:border-border/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary mb-6 shadow-sm">
                <Users className="h-6 w-6" />
              </div>
              
              <h3 className="text-5xl font-bold mb-2 text-foreground">
                {stats.total > 0 ? stats.total.toLocaleString() : "..."}
              </h3>
              <p className="text-muted-foreground mb-8 text-lg">Unique global visitors tracked.</p>

              {stats.topCountries.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-primary/80 mb-4">Top Regions</h4>
                  <div className="flex flex-wrap gap-3">
                    {stats.topCountries.filter(c => c !== "Unknown").map(country => (
                      <div key={country} className="flex items-center gap-2 rounded-full border border-border/50 bg-background px-4 py-2 shadow-sm">
                        <Globe2 className="h-4 w-4 text-primary" />
                        <span className="font-medium text-sm text-foreground">{country}</span>
                        <span className="text-xs text-muted-foreground">({stats.counts[country]})</span>
                      </div>
                    ))}
                    {stats.topCountries.length === 0 || (stats.topCountries.length === 1 && stats.topCountries[0] === "Unknown") && (
                      <span className="text-sm text-muted-foreground">Waiting for traffic...</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Globe Canvas */}
            <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-background/50 lg:aspect-auto lg:h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none mix-blend-screen" />
              <canvas
                ref={canvasRef}
                className="h-full w-full max-w-[500px] max-h-[500px] cursor-grab active:cursor-grabbing opacity-90"
                onPointerDown={(e) => {
                  pointerInteracting.current = e.clientX;
                  canvasRef.current!.style.cursor = 'grabbing';
                }}
                onPointerUp={() => {
                  pointerInteracting.current = null;
                  canvasRef.current!.style.cursor = 'grab';
                }}
                onPointerOut={() => {
                  pointerInteracting.current = null;
                  canvasRef.current!.style.cursor = 'grab';
                }}
                onMouseMove={(e) => {
                  if (pointerInteracting.current !== null) {
                    const delta = e.clientX - pointerInteracting.current;
                    pointerInteractionMovement.current = delta / 200;
                  }
                }}
                onTouchMove={(e) => {
                  if (pointerInteracting.current !== null && e.touches[0]) {
                    const delta = e.touches[0].clientX - pointerInteracting.current;
                    pointerInteractionMovement.current = delta / 100;
                  }
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
