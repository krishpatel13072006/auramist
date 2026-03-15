"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroTextOverlays() {
  // We use useScroll without a specific target to read global window scroll,
  // knowing the hero container is 500vh tall and starts at the top of the page.
  const { scrollYProgress } = useScroll();
  
  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Since the wrapper is 500vh, we can roughly map progress 0 -> 0.2 (100vh) etc.
  
  // Top-Left: Headline (Fades in slightly after start, stays for a bit)
  const tlOpacity = useTransform(smoothProgress, [0, 0.05, 0.2, 0.25], [0, 1, 1, 0]);
  const tlY = useTransform(smoothProgress, [0, 0.05, 0.2, 0.25], [20, 0, 0, -20]);

  // Top-Right: Subheadline (Fades in after headline)
  const trOpacity = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [0, 1, 1, 0]);
  const trY = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [20, 0, 0, -20]);

  // Bottom-Left: Microcopy (Fades in deeper into the scroll)
  const blOpacity = useTransform(smoothProgress, [0.45, 0.55, 0.75, 0.85], [0, 1, 1, 0]);
  const blY = useTransform(smoothProgress, [0.45, 0.55, 0.75, 0.85], [20, 0, 0, 20]);

  // Bottom-Right: Primary CTA (Fades in near the end of the hero sequence)
  const brOpacity = useTransform(smoothProgress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 0]);
  const brY = useTransform(smoothProgress, [0.75, 0.85, 0.95, 1], [20, 0, 0, 20]);
  
  // Parallax Text overlay in the middle: DESIRE
  // Fades in and scales up as progress nears the middle
  const centerTextOpacity = useTransform(smoothProgress, [0.35, 0.5, 0.65], [0, 0.15, 0]);
  const centerTextScale = useTransform(smoothProgress, [0.35, 0.65], [0.8, 1.2]);
  
  // Global backdrop color modification (Obsidian to deep purple for desired "DESIRE" section)
  const bgOpacity = useTransform(smoothProgress, [0.35, 0.5, 0.65], [0, 0.8, 0]);

  return (
    <>
      <motion.div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: "linear-gradient(135deg, rgba(5,5,5,0) 0%, rgba(45,0,75,0.8) 100%)",
          opacity: bgOpacity
        }}
      />
      
      {/* Center Parallax Element */}
      <motion.div 
        className="fixed inset-0 flex items-center justify-center pointer-events-none z-10"
        style={{ opacity: centerTextOpacity, scale: centerTextScale }}
      >
        <h1 className="text-[15vw] font-extrabold tracking-tighter text-white uppercase opacity-10 blur-sm">
          Desire
        </h1>
      </motion.div>

      <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-6 md:p-12 lg:p-16 h-[100vh]">
        {/* Top Row */}
        <div className="flex justify-between items-start mt-20 md:mt-24">
          {/* Top-Left */}
          <motion.div 
            style={{ opacity: tlOpacity, y: tlY }}
            className="max-w-md"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-white/90 drop-shadow-lg">
              AuraMist.
              <br />
              <span className="text-xl sm:text-2xl md:text-4xl lg:text-5xl text-white/60 font-semibold">Your essence,<br/>defined.</span>
            </h1>
          </motion.div>

          {/* Top-Right */}
          <motion.div 
            style={{ opacity: trOpacity, y: trY }}
            className="max-w-sm text-right hidden sm:block"
          >
            <p className="text-lg md:text-xl font-semibold text-white/80 leading-snug drop-shadow-md">
              Molecular synthesis &middot; Rare botanicals
              <br />
              <span className="text-white/50 font-medium">A signature scent that evolves with you.</span>
            </p>
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="flex justify-between items-end mb-8">
          {/* Bottom-Left */}
          <motion.div 
            style={{ opacity: blOpacity, y: blY }}
            className="max-w-sm hidden sm:block"
          >
            <p className="text-sm md:text-base font-medium text-white/60 leading-relaxed drop-shadow-md">
              Experience the future of fragrance —<br />
              personalized, enduring, evocative.
            </p>
          </motion.div>

          {/* Bottom-Right */}
          <motion.div 
            style={{ opacity: brOpacity, y: brY }}
            className="pointer-events-auto"
          >
            <a 
              href="#scents"
              className="group flex items-center gap-3 w-fit px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 hover:border-accent-gold hover:bg-white/20 rounded-full transition-all duration-300"
            >
              <span className="text-white font-semibold tracking-wide uppercase text-sm">
                Explore Scents
              </span>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center group-hover:bg-accent-gold transition-colors">
                <ArrowRight className="w-4 h-4 text-background" />
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </>
  );
}
