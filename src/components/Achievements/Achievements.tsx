"use client";

import { motion } from "framer-motion";
import { achievements } from "@/data/portfolio";
import { fadeInUp, staggerChildren } from "@/utils/motion";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div variants={fadeInUp} className="mb-10">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Achievements</p>
            <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">Recognitions</h2>
          </motion.div>
          <div className="grid gap-6 lg:grid-cols-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                variants={fadeInUp}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-7 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl transition hover:-translate-y-1"
              >
                <p className="text-5xl">🏆</p>
                <h3 className="mt-5 text-2xl font-semibold text-white">{achievement.title}</h3>
                <p className="mt-3 text-sm uppercase tracking-[0.24em] text-cyan-300">{achievement.subtitle}</p>
                <p className="mt-4 text-zinc-300">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
