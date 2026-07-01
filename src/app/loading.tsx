"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-zinc-950 text-white">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
        className="h-16 w-16 rounded-full border-4 border-transparent border-t-cyan-400"
      />
      <p className="mt-5 text-sm uppercase tracking-[0.32em] text-zinc-300">
        Loading portfolio...
      </p>
    </div>
  );
}
