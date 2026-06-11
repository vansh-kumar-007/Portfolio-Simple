"use client";

import Link from "next/link";
import { SpotifyWidget } from "@/components/ui/SpotifyWidget";

export default function Footer() {
  return (
    <footer className="border-t border-border/50 py-12 bg-background relative z-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 md:px-6 sm:flex-row">
        
        <div className="flex flex-col items-center gap-4 sm:items-start">
          <p className="text-sm font-medium text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Vansh Kumar. Built with Next.js, Framer Motion & Tailwind.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground font-semibold justify-center sm:justify-start">
            <Link href="https://github.com/vansh-kumar-007" target="_blank" className="hover:text-primary transition-colors">
              GitHub
            </Link>
            <Link href="https://www.linkedin.com/in/vanshkumar007/" target="_blank" className="hover:text-primary transition-colors">
              LinkedIn
            </Link>
            <Link href="mailto:vanshkumar.fds@gmail.com" className="hover:text-primary transition-colors">
              Email
            </Link>
          </div>
        </div>

        <div className="flex shrink-0">
          <SpotifyWidget />
        </div>

      </div>
    </footer>
  );
}
