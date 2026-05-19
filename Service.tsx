"use client";

import { motion } from "framer-motion";
import {
  Search,
  BarChart3,
  Megaphone,
  PenTool
} from "lucide-react";

const services = [
  {
    title: "SEO Strategy",
    icon: Search,
    desc: "Rank higher and grow organic traffic."
  },
  {
    title: "Paid Ads",
    icon: Megaphone,
    desc: "Performance-driven ad campaigns."
  },
  {
    title: "Analytics",
    icon: BarChart3,
    desc: "Data-backed growth optimization."
  },
  {
    title: "Brand Design",
    icon: PenTool,
    desc: "Luxury branding for modern companies."
  }
];

export default function Service() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="text-5xl font-bold mb-16">
          Premium Services
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={i}
              className="glass rounded-3xl p-10"
            >
              <service.icon className="w-12 h-12 mb-6" />

              <h3 className="text-2xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-zinc-400">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}