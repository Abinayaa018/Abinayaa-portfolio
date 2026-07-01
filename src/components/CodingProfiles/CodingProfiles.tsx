"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Link, ShieldCheck, Terminal } from "lucide-react";
import { codingProfiles } from "@/data/portfolio";
import { fadeInUp, staggerChildren } from "@/utils/motion";

const iconMap: Record<string, ReactNode> = {
  LeetCode: <Terminal className="h-5 w-5" />,
  Skillrack: <ShieldCheck className="h-5 w-5" />,
  GitHub: <Link className="h-5 w-5" />,
};

export default function CodingProfiles() {
  return (
    <section id="profiles" className="py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div variants={fadeInUp} className="mb-10">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Coding Profiles</p>
            <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">Competitive presence</h2>
          </motion.div>
          <div className="grid gap-6 lg:grid-cols-3">
            {codingProfiles.map((profile, index) => (
              <motion.div
                key={profile.name}
                variants={fadeInUp}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group rounded-[2rem] border border-white/10 bg-slate-950/80 p-7 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl transition hover:-translate-y-1"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/10 text-cyan-300">
                      {iconMap[profile.name]}
                    </span>
                    <div>
                      <h3 className="text-2xl font-semibold text-white">{profile.name}</h3>
                      <p className="text-sm text-zinc-400">{profile.extra ?? "Problem solving profile"}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-cyan-300" />
                </div>
                <div className="mt-6 space-y-3 text-sm text-zinc-300">
                  <p>
                    <span className="font-semibold text-white">Solved:</span> {profile.solved}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Rank:</span> {profile.rank}
                  </p>
                </div>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  View Profile
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
