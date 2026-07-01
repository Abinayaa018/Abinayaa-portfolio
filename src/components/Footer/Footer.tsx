"use client";

import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950/90 py-16 text-zinc-300">
      <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),transparent_40%)]" />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Thanks for visiting</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">Made with ❤️ by Abinayaa A</h2>
        </div>
        <a href="#home" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-cyan-400/30 hover:bg-cyan-400/10">
          Back to top
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
      <div className="mt-10 border-t border-white/10 pt-8 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} ABINAYAA A. All rights reserved.
      </div>
    </footer>
  );
}
