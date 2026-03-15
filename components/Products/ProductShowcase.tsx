"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Link from "next/link";
import { products } from "@/lib/productData";

gsap.registerPlugin(ScrollTrigger);

export default function ProductShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = scrollWrapperRef.current;
    
    if (!section || !wrapper) return;

    // The total width we need to scroll horizontally
    // is the wrapper's scrollWidth minus the window innerWidth
    const getScrollAmount = () => -(wrapper.scrollWidth - window.innerWidth);

    const tween = gsap.to(wrapper, {
      x: getScrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${wrapper.scrollWidth - window.innerWidth}`,
        pin: true,
        scrub: 1, // Smooth scrolling effect
        invalidateOnRefresh: true, // Recalculate on resize
      }
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="scents" className="relative w-full h-screen bg-background overflow-hidden">
      {/* Background Parallax Typography */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap opacity-5 pointer-events-none">
        <h2 className="text-[20vw] font-extrabold uppercase tracking-tighter text-white">
          The Collection
        </h2>
      </div>

      <div 
        ref={scrollWrapperRef}
        className="absolute top-0 left-0 h-full flex items-center px-[10vw]"
      >
        <div className="flex gap-16 md:gap-32 h-[70vh]">
          {/* Intro Text Card */}
          <div className="w-[85vw] md:w-[40vw] flex-shrink-0 flex flex-col justify-center pr-8 md:pr-12">
            <h3 className="text-3xl md:text-6xl font-semibold mb-6 text-white/90">
              Scents that define you.
            </h3>
            <p className="text-base md:text-xl text-white/60 leading-relaxed text-balance">
              Each AuraMist fragrance is meticulously crafted using rare botanicals and molecular synthesis, creating an evolving signature that reacts uniquely to your skin chemistry.
            </p>
          </div>

          {/* Product Cards */}
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              className="group relative w-[80vw] md:w-[35vw] h-full flex-shrink-0 perspective-1000"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              {/* Product Info (Appears on Hover via group-hover) */}
              <div className="absolute -top-16 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                <h4 className="text-2xl font-semibold text-white">{product.name}</h4>
                <p className="text-accent-gold text-sm tracking-widest uppercase mt-1">{product.notes}</p>
              </div>
              
              {/* Glassmorphic Container with 3D Hover Tilt */}
              <motion.div 
                className="w-full h-full glass-panel overflow-hidden relative cursor-pointer"
                whileHover={{ rotateY: -5, rotateX: 5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Background Color Glow overlay based on product color */}
                <div 
                  className="absolute inset-0 opacity-20 mix-blend-overlay z-10 transition-opacity duration-700 group-hover:opacity-40"
                  style={{ backgroundColor: product.color }}
                />
                
                {/* The Product Image */}
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
                />

                {/* Hover Reveal Button */}
                 <div className="absolute inset-x-0 bottom-0 p-8 flex justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
                   <Link href={`/products/${product.id}`} className="glass px-8 py-3 rounded-full text-white font-medium hover:bg-white hover:text-black transition-colors">
                     Discover {product.name}
                   </Link>
                 </div>
              </motion.div>
            </motion.div>
          ))}
          
          {/* Spacer block at the end to allow the last card to reach the center */}
          <div className="w-[15vw] md:w-[30vw] flex-shrink-0" />
        </div>
      </div>
    </section>
  );
}
