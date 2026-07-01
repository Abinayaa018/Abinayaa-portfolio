"use client";

import { motion } from "framer-motion";
import { certifications } from "@/data/portfolio";
import { fadeInUp, staggerChildren } from "@/utils/motion";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div variants={fadeInUp} className="mb-10">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Certifications</p>
            <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">Verified training</h2>
          </motion.div>
          <div className="grid gap-6 lg:grid-cols-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                variants={fadeInUp}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group rounded-[2rem] border border-white/10 bg-slate-950/80 p-7 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl transition hover:-translate-y-1"
              >
                <h3 className="text-2xl font-semibold text-white">{cert.title}</h3>
                <p className="mt-4 text-sm uppercase tracking-[0.24em] text-cyan-300">{cert.issuer}</p>
                <p className="mt-4 text-zinc-300">{cert.detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
