"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerChildren } from "@/utils/motion";
import { skillCategories } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div variants={fadeInUp} className="mb-10">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Skills</p>
            <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">Technical stack</h2>
          </motion.div>
          <div className="grid gap-6 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                variants={fadeInUp}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/30"
              >
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                <div className="mt-5 space-y-3">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition group-hover:bg-cyan-400/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
