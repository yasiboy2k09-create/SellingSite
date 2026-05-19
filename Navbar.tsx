"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 glass"
    >
      <div className="container flex items-center justify-between py-5">
        <h1 className="text-2xl font-bold">
          KVS Marketing
        </h1>

        <nav className="hidden md:flex gap-8 text-zinc-300">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition">
          Get Started
        </button>
      </div>
    </motion.header>
  );
}