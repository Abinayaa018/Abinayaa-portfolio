"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/utils/motion";
import { internship } from "@/data/portfolio";

export default function Internship() {
  return (
    <section id="experience" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.1),transparent_30%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65 }} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Internship</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-4xl font-semibold text-white">{internship.company}</h2>
              <p className="mt-2 text-zinc-300">{internship.location} • {internship.duration}</p>
              <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-300">
                I worked on full-stack systems using the MERN stack, building responsive user interfaces and reliable backend APIs while integrating cloud-ready database solutions.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-zinc-200 shadow-lg shadow-cyan-500/10">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Responsibilities</p>
              <ul className="mt-4 space-y-3 text-zinc-300">
                {internship.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
