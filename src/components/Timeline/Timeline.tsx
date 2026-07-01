"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerChildren } from "@/utils/motion";
import { educationTimeline } from "@/data/portfolio";

export default function Timeline() {
  return (
    <section id="education" className="relative overflow-hidden py-24">
      <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.08),transparent_20%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div variants={fadeInUp} className="mb-10">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Education</p>
            <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">Timeline</h2>
          </motion.div>
          <div className="space-y-8">
            {educationTimeline.map((item, index) => (
              <motion.div
                key={item.institution}
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-gray-900/20 backdrop-blur-xl"
              >
                <div className="absolute inset-y-0 left-6 w-1 rounded-full bg-cyan-400/30" />
                <div className="relative pl-10">
                  <span className="text-sm uppercase tracking-[0.32em] text-cyan-300">{item.period}</span>
                  <h3 className="mt-4 text-2xl font-semibold text-white">{item.institution}</h3>
                  <p className="mt-3 text-base leading-7 text-zinc-300">{item.degree}</p>
                  <p className="mt-2 text-sm text-cyan-200">{item.score}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
