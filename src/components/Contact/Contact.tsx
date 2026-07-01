"use client";

import { Link, Mail, Phone } from "lucide-react";
import { contactDetails } from "@/data/portfolio";
import { motion } from "framer-motion";
import { fadeInUp, staggerChildren } from "@/utils/motion";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),transparent_30%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div variants={fadeInUp} className="mb-10">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Contact</p>
            <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">Let's build something together</h2>
          </motion.div>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.form variants={fadeInUp} className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-zinc-300">
                  <span>Name</span>
                  <input type="text" placeholder="Your name" className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/20" />
                </label>
                <label className="space-y-2 text-sm text-zinc-300">
                  <span>Email</span>
                  <input type="email" placeholder="Your email" className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/20" />
                </label>
              </div>
              <label className="space-y-2 text-sm text-zinc-300">
                <span>Subject</span>
                <input type="text" placeholder="Project brief" className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/20" />
              </label>
              <label className="space-y-2 text-sm text-zinc-300">
                <span>Message</span>
                <textarea placeholder="Tell me about your idea" rows={5} className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/20" />
              </label>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-3xl bg-cyan-400 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                Send message
              </button>
            </motion.form>
            <motion.div variants={fadeInUp} className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 text-zinc-300 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Contact details</p>
              <div className="space-y-4">
                {contactDetails.map((contact) => (
                  <a key={contact.label} href={contact.href} className="group flex items-start gap-4 rounded-3xl border border-white/10 bg-slate-950/30 p-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/10">
                    <span className="mt-1 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                      {contact.label === "Email" ? <Mail className="h-5 w-5" /> : contact.label === "Phone" ? <Phone className="h-5 w-5" /> : <Link className="h-5 w-5" />}
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{contact.label}</p>
                      <p className="mt-2 text-sm text-white">{contact.value}</p>
                    </div>
                  </a>
                ))}
              </div>
              <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/70 p-6 text-sm text-zinc-300">
                <p className="text-white">Social</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href="#" className="rounded-full bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-cyan-400/10">LinkedIn</a>
                  <a href="#" className="rounded-full bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-cyan-400/10">GitHub</a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
