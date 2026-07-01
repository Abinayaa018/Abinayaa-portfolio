"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { fadeIn, fadeInUp, staggerChildren } from "@/utils/motion";

const roles = [
  "MERN Stack Developer",
  "Full Stack Developer",
  "AI Enthusiast",
  "React Developer",
  "Problem Solver",
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const role = roles[currentRole];
    let count = 0;
    const interval = window.setInterval(() => {
      setTypedText(role.slice(0, count));
      if (count === role.length) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }, 1500);
      }
      count += 1;
    }, 90);

    return () => window.clearInterval(interval);
  }, [currentRole]);

  return (
    <section id="home" className="relative overflow-hidden pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_28%),radial-gradient(circle_at_70%_10%,_rgba(255,255,255,0.08),_transparent_22%)]" />
      <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute right-0 top-40 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 h-[420px] bg-[linear-gradient(180deg,rgba(15,23,42,0)_0%,rgba(15,23,42,0.95)100%)]" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 pb-24 pt-16 md:px-10 lg:flex-row lg:items-center lg:justify-between">
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="max-w-2xl"
        >
          <motion.div variants={fadeInUp} className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-cyan-200 shadow-lg shadow-cyan-500/10 backdrop-blur-xl ring-1 ring-white/10">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />
            Premium developer portfolio
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            ABINAYAA A
          </motion.h1>
          <motion.p variants={fadeInUp} className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
            I design polished web experiences, build performant full-stack products, and bring AI-enabled applications to life with elegant interfaces and robust backend systems.
          </motion.p>
          <motion.div variants={fadeInUp} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-cyan-400/30 hover:bg-cyan-400/10">
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>
          <motion.div variants={fadeInUp} className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Role</p>
            <div className="mt-4 flex items-end gap-2 text-3xl font-semibold text-white sm:text-4xl">
              <span>{typedText}</span>
              <span className="h-8 w-1 animate-pulse rounded-full bg-cyan-300" />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeIn}
          className="group relative mx-auto flex h-[520px] w-full max-w-xl items-center justify-center"
        >
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.2),transparent_46%)] blur-3xl transition duration-500 group-hover:scale-105" />
          <div className="absolute -left-12 top-16 h-28 w-28 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute -right-10 bottom-8 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative h-[300px] w-[300px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-[#020617] p-5 shadow-2xl shadow-cyan-500/10">
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem]">
              <Image
                src="/profile.JPG"
                alt="Abinayaa A"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                style={{ objectFit: "contain", objectPosition: "center" }}
                priority
                className="rounded-[2.5rem]"
              />
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08),transparent_50%)]" />
            <div className="absolute left-6 top-6 h-16 w-16 rounded-full bg-cyan-400/10 blur-2xl" />
            <div className="absolute right-8 top-24 h-10 w-10 rounded-full bg-violet-400/15 blur-2xl" />
            <div className="absolute left-10 bottom-10 h-20 w-20 rounded-full bg-slate-200/5 blur-3xl" />
            <div className="absolute bottom-2 left-0 right-0 z-10 px-4">
              <div className="rounded-[1.25rem] border border-white/10 bg-slate-950/90 px-3 py-2 text-left backdrop-blur-xl">
                <p className="text-[10px] uppercase tracking-[0.24em] text-cyan-300">Profile</p>
                <h3 className="mt-1 text-base font-semibold text-white">Abinayaa A</h3>
                <p className="mt-1 max-w-[200px] text-[10px] leading-4 text-zinc-300">
                  Professional portrait.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
