"use client";

import { motion } from "framer-motion";
import { leadershipRoles } from "@/data/portfolio";
import { fadeInUp, staggerChildren } from "@/utils/motion";

export default function Leadership() {
  return (
    <section id="leadership" className="py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div variants={fadeInUp} className="mb-10">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Leadership</p>
            <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">Roles & experience</h2>
          </motion.div>
          <div className="space-y-8">
            {leadershipRoles.map((role, index) => (
              <motion.div
                key={role.role}
                variants={fadeInUp}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 text-zinc-300">
                  <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">{role.period}</span>
                  <span className="text-sm uppercase tracking-[0.24em] text-cyan-300">{role.organization}</span>
                </div>
                <h3 className="mt-5 text-3xl font-semibold text-white">{role.role}</h3>
                <p className="mt-4 max-w-2xl text-zinc-300 leading-7">{role.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
