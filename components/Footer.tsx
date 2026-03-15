"use client";

import Link from "next/link";
import { products } from "@/lib/productData";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Create a parallax effect for the giant typography at the bottom
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["50%", "0%"]);
  const textOpacity = useTransform(scrollYProgress, [0.5, 1], [0, 1]);

  return (
    <footer ref={containerRef} className="relative w-full bg-[#050505] pt-32 pb-8 overflow-hidden border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-32">
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2 pr-12">
            <Link href="/">
              <h3 className="text-3xl font-bold text-white mb-6">AuraMist</h3>
            </Link>
            <p className="text-white/60 leading-relaxed max-w-md">
              The future of fragrance. Molecular synthesis combined with rare botanicals to create an evolving signature that reacts uniquely to you.
            </p>
            <div className="mt-8 flex gap-4">
              <input 
                type="email" 
                placeholder="Join the newsletter" 
                className="bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white focus:outline-none focus:border-accent-gold transition-colors w-full max-w-xs"
              />
              <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-white/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          {/* Links Cols */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-sm text-accent-gold">Collection</h4>
            <ul className="space-y-4">
              {products.slice(0, 4).map(product => (
                <li key={product.id}>
                  <Link href={`/products/${product.id}`} className="text-white/60 hover:text-white transition-colors relative group w-fit block">
                    {product.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-sm text-accent-gold">Explore</h4>
            <ul className="space-y-4">
              {[
                { name: "Our Philosophy", href: "/#philosophy" },
                { name: "Sustainability", href: "/#sustainability" },
                { name: "Boutiques", href: "/#boutique" },
                { name: "Contact Us", href: "#" },
                { name: "Journal", href: "#" }
              ].map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/60 hover:text-white transition-colors relative group w-fit block">
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-white/40 text-sm border-t border-white/10 pt-8">
          <p>&copy; {new Date().getFullYear()} AuraMist Fragrances. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Giant Parallax Typography */}
      <motion.div 
        className="absolute bottom-0 left-0 w-full flex justify-center pointer-events-none select-none overflow-hidden"
        style={{ y: textY, opacity: textOpacity }}
      >
        <h1 className="text-[18vw] font-black tracking-tighter text-transparent bg-clip-text bg-[linear-gradient(180deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_100%)]">
          AuraMist
        </h1>
      </motion.div>
    </footer>
  );
}
