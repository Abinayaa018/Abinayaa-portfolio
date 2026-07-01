"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerChildren } from "@/utils/motion";
import { resumeSummary } from "@/data/portfolio";

function CountUp({ end, suffix }: { end: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let interval: number | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        let count = 0;
        const increment = Math.max(1, Math.floor(end / 40));
        interval = window.setInterval(() => {
          count += increment;
          if (count >= end) {
            if (interval) window.clearInterval(interval);
            setValue(end);
          } else {
            setValue(count);
          }
        }, 30);

        observer.disconnect();
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (interval) window.clearInterval(interval);
    };
  }, [end]);

  return (
    <div ref={ref} className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
      {value}
      {suffix}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.06),transparent_35%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div variants={fadeInUp} className="mb-10 max-w-3xl rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">About Me</p>
            <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">Professional summary</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-300">
              {resumeSummary.description}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {resumeSummary.statistics.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-cyan-500/5 backdrop-blur-xl">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                  <p className="mt-3 text-sm uppercase tracking-[0.24em] text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
