"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/productData";

export default function ProductStory({ product }: { product: Product }) {
  return (
    <section className="py-24 md:py-48 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Story Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight">
            The Alchemy of Scent
          </h2>
          <div className="space-y-6">
            <p className="text-white/70 text-lg md:text-xl leading-relaxed">
              {product.fullDescription}
            </p>
            <p className="text-white/50 text-base leading-relaxed">
              At AuraMist, we believe every fragrance is a living thing. By combining the purest botanical extracts with synthesized glass-like molecules, we've created a scent that doesn't just sit on the skin — it evolves with it.
            </p>
          </div>
        </motion.div>

        {/* Note Breakdown */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel p-8 md:p-12 relative z-10"
          >
            <h3 className="text-2xl font-bold text-accent-gold mb-8 uppercase tracking-widest">Fragrance Architecture</h3>
            
            <div className="space-y-8">
              <div>
                <span className="text-white/40 text-xs uppercase tracking-widest mb-3 block">Top Notes — Initial Impression</span>
                <div className="flex flex-wrap gap-3">
                  {product.topNotes.map(note => (
                    <span key={note} className="px-4 py-2 border border-white/10 rounded-full text-white/80 text-sm whitespace-nowrap">
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-white/40 text-xs uppercase tracking-widest mb-3 block">Heart Notes — The Character</span>
                <div className="flex flex-wrap gap-3">
                  {product.middleNotes.map(note => (
                    <span key={note} className="px-4 py-2 border border-accent-gold/20 bg-accent-gold/5 rounded-full text-accent-gold text-sm whitespace-nowrap">
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-white/40 text-xs uppercase tracking-widest mb-3 block">Base Notes — The Memory</span>
                <div className="flex flex-wrap gap-3">
                  {product.baseNotes.map(note => (
                    <span key={note} className="px-4 py-2 border border-white/10 rounded-full text-white/80 text-sm whitespace-nowrap">
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Abstract Glow */}
          <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full blur-[100px] opacity-20 pointer-events-none" style={{ backgroundColor: product.color }} />
        </div>
      </div>
    </section>
  );
}
