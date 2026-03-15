"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, AudioLines, Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Initialize audio instance
    const audio = new Audio("/audio/auramist-theme.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    // Autoplay attempt (browsers usually block this unless interacted)
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Auto-play was prevented by the browser. 
          // We just leave isPlaying as false so the user can click play manually.
          setIsPlaying(false);
        });
    }

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.header
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-black/40 backdrop-blur-md py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand */}
        <Link href="/" aria-label="AuraMist Home">
          <span className="font-sans font-extrabold text-2xl tracking-tight text-white/90">
            AuraMist
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8 items-center text-sm font-medium text-white/70">
          <Link href="/#scents" className="hover:text-white transition-colors">Scents</Link>
          <Link href="/#philosophy" className="hover:text-white transition-colors">Philosophy</Link>
          <Link href="/#sustainability" className="hover:text-white transition-colors">Sustainability</Link>
          <Link href="/#boutique" className="hover:text-white transition-colors">Boutique</Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={toggleAudio}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-accent-gold/50 transition-colors group"
          >
            <AnimatePresence mode="wait">
              {isPlaying ? (
                <motion.div
                  key="playing"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <AudioLines className="w-5 h-5 text-accent-gold" />
                </motion.div>
              ) : (
                <motion.div
                  key="paused"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Play className="w-5 h-5 text-white/60 group-hover:text-white transition-colors pl-0.5" />
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Soft Glow Pulse when playing */}
            {isPlaying && (
              <span className="absolute inset-0 rounded-full animate-ping opacity-20 bg-accent-gold"></span>
            )}
          </button>
          
          <Link
            href="/#scents"
            className="px-6 py-2.5 bg-white text-background font-semibold text-sm rounded-full hover:bg-white/90 transition-colors"
          >
            Discover
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-t border-white/10 flex flex-col p-8 gap-6 md:hidden z-50"
          >
            {[
              { name: "Scents", href: "/#scents" },
              { name: "Philosophy", href: "/#philosophy" },
              { name: "Sustainability", href: "/#sustainability" },
              { name: "Boutique", href: "/#boutique" }
            ].map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-bold text-white/80 hover:text-accent-gold transition-colors"
              >
                {link.name}
              </Link>
            ))}

            <Link 
              href="/#scents" 
              onClick={() => setMenuOpen(false)}
              className="mt-4 px-8 py-4 bg-white text-black text-center rounded-full font-bold text-lg"
            >
              Discover Collection
            </Link>
            
            <div className="pt-6 border-t border-white/10 flex justify-between items-center">
              <span className="text-white/40 text-sm uppercase tracking-widest">AuraMist Audio</span>
              <button
                onClick={toggleAudio}
                className="flex items-center gap-3 text-accent-gold"
              >
                {isPlaying ? <AudioLines className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                <span className="font-bold">{isPlaying ? "NOW PLAYING" : "PLAY THEME"}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
