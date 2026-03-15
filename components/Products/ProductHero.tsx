"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Product } from "@/lib/productData";

export default function ProductHero({ product }: { product: Product }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Background Image with Parallax */}
      <motion.div style={{ y, scale, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover opacity-60"
          priority
        />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-20 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-accent-gold tracking-[0.3em] uppercase text-sm font-bold mb-4 block">
            The Essence of AuraMist
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold text-white tracking-tighter mb-6 drop-shadow-2xl">
            {product.name}
          </h1>
          <p className="text-white/80 text-base sm:text-lg md:text-2xl max-w-2xl mx-auto font-light leading-relaxed italic">
            "{product.description}"
          </p>
        </motion.div>

        {/* Dynamic Color Glow */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 0.3 }}
           transition={{ duration: 2, delay: 0.5 }}
           className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full blur-[120px] pointer-events-none -z-10"
           style={{ backgroundColor: product.color }}
        />
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-white/40 uppercase tracking-[0.2em] text-[10px]">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent-gold to-transparent" />
      </motion.div>
    </section>
  );
}
