"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/productData";

export default function ProductStats({ product }: { product: Product }) {
  const stats = [
    { label: "Intensity", value: product.stats.intensity, description: "Depth and concentration" },
    { label: "Longevity", value: product.stats.longevity, description: "Duration on skin" },
    { label: "Sillage", value: product.stats.sillage, description: "Projection and trail" },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass p-6 sm:p-10 rounded-3xl relative overflow-hidden group"
            >
              {/* Background Glow */}
              <div 
                className="absolute inset-x-0 bottom-0 h-1 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-500"
                style={{ backgroundColor: product.color }}
              />

              <h4 className="text-white/40 uppercase tracking-[0.2em] text-[10px] sm:text-xs font-bold mb-6">{stat.label}</h4>
              
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl sm:text-6xl font-light text-white tracking-tighter">{stat.value}</span>
                <span className="text-white/20 text-lg sm:text-xl">/ 10</span>
              </div>

              <div className="w-full h-1 bg-white/10 rounded-full mb-6 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${stat.value * 10}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                  className="h-full"
                  style={{ backgroundColor: product.color }}
                />
              </div>

              <p className="text-white/60 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <button className="px-12 py-5 rounded-full bg-accent-gold text-black font-bold text-lg hover:scale-105 transition-transform">
            Add To Collection — $245
          </button>
          <p className="mt-6 text-white/30 text-xs uppercase tracking-widest pointer-events-none">
            Complimentary shipping on all flagship fragrances
          </p>
        </motion.div>
      </div>
    </section>
  );
}
