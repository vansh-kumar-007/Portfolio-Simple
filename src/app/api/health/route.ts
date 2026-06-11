import { NextResponse } from 'next/server';

export async function GET() {
  const apis = [
    { id: "cyber-arena", name: "CyberArena RL", url: "https://cyberarena-api.onrender.com/docs" },
    { id: "face-detection", name: "Face Detection", url: "https://face-detection-app-wgm4.onrender.com/docs" },
    { id: "spam-classifier", name: "Spam Classifier", url: "https://spam-classifier-ps0y.onrender.com/docs" }
  ];

  const results = await Promise.all(apis.map(async (api) => {
    const start = Date.now();
    try {
      // AbortController to handle timeouts (Render free tiers can take 50s to wake up)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout to classify as "awakening"

      const res = await fetch(api.url, { signal: controller.signal, method: "HEAD" });
      clearTimeout(timeoutId);
      
      const latency = Date.now() - start;
      
      if (res.ok) {
        return {
          id: api.id,
          name: api.name,
          status: "online",
          latency
        };
      } else {
        return {
          id: api.id,
          name: api.name,
          status: "offline",
          latency: null
        };
      }
    } catch (error: any) {
      // If it times out or takes longer than 8s, it's probably waking up from cold start on Render
      if (error.name === 'AbortError' || (Date.now() - start) >= 8000) {
        return {
          id: api.id,
          name: api.name,
          status: "awakening",
          latency: null
        };
      }
      return {
        id: api.id,
        name: api.name,
        status: "offline",
        latency: null
      };
    }
  }));

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    services: results
  });
}
