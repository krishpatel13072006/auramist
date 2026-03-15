"use client";

import { motion } from "framer-motion";

const gridItems = [
  {
    title: "The Workshop",
    subtitle: "Behind the alchemy",
    span: "col-span-1 md:col-span-2 row-span-2",
    img: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&q=80&w=1200", // Dark moody laboratory
  },
  {
    title: "Sustainability",
    subtitle: "Conscious extraction",
    span: "col-span-1 row-span-1",
    img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800", // Nature/botanical elements
  },
  {
    title: "Boutiques",
    subtitle: "Find a location",
    span: "col-span-1 row-span-1",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800", // Luxury architecture
  },
  {
    title: "Personalization",
    subtitle: "Engrave your bottle",
    span: "col-span-1 md:col-span-2 row-span-1",
    img: "https://images.unsplash.com/photo-1510070112810-d4e9a46d9e91?auto=format&fit=crop&q=80&w=1200", // Craftsmanship
  }
];

export default function BoutiqueGrid() {
  return (
    <section id="boutique" className="w-full min-h-screen bg-[#050505] py-32 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="mb-12 md:mb-16 md:flex justify-between items-end"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
              Enter the AuraMist World
            </h2>
            <p className="text-white/60 text-base sm:text-lg max-w-xl text-balance">
              Explore our commitment to craftsmanship, discover exclusive boutiques, 
              and personalize your signature scent.
            </p>
          </div>
          
          <button className="hidden md:flex items-center gap-2 text-accent-gold uppercase tracking-widest text-sm font-semibold hover:text-white transition-colors">
            View All Experiences &rarr;
          </button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px] sm:auto-rows-[300px]">
          {gridItems.map((item, i) => (
            <motion.div
              key={i}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer ${item.span}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Image with zoom effect */}
              <img 
                src={item.img} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Dark overlay for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              
              {/* Glassmorphic border overlay */}
              <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none group-hover:border-white/30 transition-colors duration-500" />
              
              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex justify-between items-end">
                <div>
                  <p className="text-accent-gold text-[10px] sm:text-xs uppercase tracking-widest font-bold mb-2">
                    {item.subtitle}
                  </p>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                
                {/* Magnetic-like hover reveal arrow - Visible on small screens by default */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass flex items-center justify-center translate-y-0 opacity-100 md:translate-y-4 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-white text-sm sm:text-base">&rarr;</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
