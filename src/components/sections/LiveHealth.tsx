"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Server, RefreshCw } from "lucide-react";

type ServiceStatus = {
  id: string;
  name: string;
  status: "online" | "offline" | "awakening" | "loading";
  latency: number | null;
};

export default function LiveHealth() {
  const [services, setServices] = useState<ServiceStatus[]>([
    { id: "cyber-arena", name: "CyberArena RL", status: "loading", latency: null },
    { id: "face-detection", name: "Face Detection", status: "loading", latency: null },
    { id: "spam-classifier", name: "Spam Classifier", status: "loading", latency: null },
  ]);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchHealth = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      if (data.services) {
        setServices(data.services);
        setLastUpdated(new Date(data.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      }
    } catch (error) {
      console.error("Failed to fetch health status", error);
    }
    setIsRefreshing(false);
  };

  useEffect(() => {
    fetchHealth();
    // Refresh every 15 seconds
    const interval = setInterval(fetchHealth, 15000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-primary shadow-[0_0_10px_rgba(16,185,129,0.6)]";
      case "awakening": return "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.6)]";
      case "offline": return "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]";
      default: return "bg-muted-foreground";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "online": return "Online";
      case "awakening": return "Awakening (Render Free Tier)";
      case "offline": return "Offline";
      default: return "Checking...";
    }
  };

  return (
    <section className="relative mx-auto max-w-7xl px-4 md:px-6 pb-24 pt-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-6 md:p-8 rounded-[2rem] bg-muted/20 border border-border/50 shadow-sm relative overflow-hidden group"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-8 relative z-10">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground">Live API Status</h3>
              <p className="text-sm text-muted-foreground mt-1">Real-time health of deployed machine learning models</p>
            </div>
          </div>
          <button
            onClick={fetchHealth}
            disabled={isRefreshing}
            className="flex items-center justify-center gap-2 rounded-xl border border-border/50 bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary hover:border-primary/30 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>{lastUpdated ? `Updated ${lastUpdated}` : "Ping APIs"}</span>
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 relative z-10">
          <AnimatePresence mode="popLayout">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group/card relative overflow-hidden rounded-2xl border border-border/50 bg-background p-5 transition-all hover:border-primary/40 hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">
                  <Server className="h-5 w-5 text-muted-foreground group-hover/card:text-primary transition-colors" />
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      {getStatusText(service.status)}
                    </span>
                    <span className="relative flex h-3 w-3 ml-1">
                      {(service.status === "online" || service.status === "awakening") && (
                        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${service.status === "online" ? "bg-primary" : "bg-yellow-400"}`}></span>
                      )}
                      <span className={`relative inline-flex h-3 w-3 rounded-full ${getStatusColor(service.status)}`}></span>
                    </span>
                  </div>
                </div>
                <h4 className="font-bold text-foreground text-lg mb-1">{service.name}</h4>
                <div className="mt-2 text-xs font-mono text-muted-foreground min-h-[1.25rem]">
                  {service.status === "loading" && "Pinging server nodes..."}
                  {service.status === "online" && service.latency !== null && `${service.latency}ms response time`}
                  {service.status === "awakening" && "Spinning up instance (up to 50s)..."}
                  {service.status === "offline" && "Service currently unavailable"}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
