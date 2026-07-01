"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "@/components/Theme/ThemeProvider";
import ThemeToggle from "@/components/Theme/ThemeToggle";
import useScrollDirection from "@/hooks/useScrollDirection";
import { navLinks } from "@/data/portfolio";

export default function Navbar() {
  const scrollDirection = useScrollDirection();
  const { theme } = useTheme();

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-40 backdrop-blur-xl transition-transform duration-300 ${
        scrollDirection === "down" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 text-sm text-zinc-200 md:px-10">
        <Link href="#home" className="text-lg font-semibold tracking-[0.24em] text-white/90">
          ABINAYAA A
        </Link>

        <nav className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="relative rounded-full px-3 py-2 text-sm text-zinc-300 transition hover:text-white"
            >
              {link.label}
              <span className="absolute left-1/2 top-full mt-1 h-0.5 w-0 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-3/4" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full border border-cyan-400/20 bg-white/5 px-4 py-2 text-sm text-cyan-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 md:inline-flex"
          >
            Contact
          </a>
        </div>
      </div>
    </motion.header>
  );
}
