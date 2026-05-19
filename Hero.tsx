"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center section relative">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-black" />

      <div className="container relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl font-bold leading-tight"
        >
          We Scale
          <span className="gradient block">
            Modern Brands
          </span>
        </motion.h1>

        <p className="max-w-2xl mx-auto mt-8 text-zinc-400 text-lg">
          High-performance digital marketing systems
          designed for startups, agencies, and premium brands.
        </p>

        <div className="flex justify-center gap-4 mt-10 flex-wrap">
          <button className="bg-white text-black px-8 py-4 rounded-full font-semibold">
            Start Project
          </button>

          <button className="border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 transition">
            View Services
          </button>
        </div>
      </div>
    </section>
  );
}