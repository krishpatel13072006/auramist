"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FRAME_COUNT = 150;
// Note: Pad start with 3 zeroes as per typical frame output.
const INITIAL_FRAME_PATH = (index: number) =>
  `/images/auramist/hero/perfume video_${index.toString().padStart(3, "0")}.jpg`;

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    if (!canvas) return; 
    const context = canvas.getContext("2d");
    if (!context) return;

    // Increase resolution for retinal displays (Device Pixel Ratio)
    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      context.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    
    setCanvasSize();

    const frameCount = FRAME_COUNT;
    const images: HTMLImageElement[] = [];
    const airpods = { frame: 0 };

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = INITIAL_FRAME_PATH(i);
      images.push(img);
    }

    // Force first render when first image loads
    if (images[0]) {
      images[0].onload = render;
      // also just render immediately in case it's cached
      render();
    }

    function render() {
      // Because we scaled the context by dpr, logical coordinates equal window coordinates
      context!.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      const img = images[airpods.frame];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const canvasWidth = window.innerWidth;
      const canvasHeight = window.innerHeight;
      
      const canvasRatio = canvasWidth / canvasHeight;
      const imgRatio = img.width / img.height;
      
      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      // Cover logic
      if (canvasRatio > imgRatio) {
        // Canvas is wider than image
        drawHeight = canvasWidth / imgRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      } else {
        // Canvas is taller than image
        drawWidth = canvasHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      }

      // To make it ultra-HD, we ensure image smoothing is enabled
      context!.imageSmoothingEnabled = true;
      context!.imageSmoothingQuality = "high";
      
      context!.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }

    const anim = gsap.to(airpods, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none", // linear
      onUpdate: () => { requestAnimationFrame(render); },
    });

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      // Calculate end based on 500vh container vs 100vh sticky
      end: "bottom bottom", 
      animation: anim,
      scrub: 0.5, // smooth scrubbing
    });

    const handleResize = () => {
      setCanvasSize();
      render();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      anim.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none">
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-background pointer-events-auto">
        <canvas
          ref={canvasRef}
          className="canvas-container block absolute top-0 left-0"
          role="img"
          aria-label="AuraMist flagship fragrance bottle fluid animation revealing essence notes"
        />
        
        {/* Subtle vignette/gradient to ensure corner text is ultra readable */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,#050505_100%)] opacity-80" />
      </div>
    </div>
  );
}
