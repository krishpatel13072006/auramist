"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

function GlassOrb({ position, scale, color, distort }: { position: [number, number, number], scale: number, color: string, distort: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating rotation
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      
      // Mouse parallax
      const targetX = (state.pointer.x * window.innerWidth) / 20;
      const targetY = (state.pointer.y * window.innerHeight) / 20;
      
      meshRef.current.position.x += (targetX + position[0] - meshRef.current.position.x) * 0.05;
      meshRef.current.position.y += (targetY + position[1] - meshRef.current.position.y) * 0.05;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          envMapIntensity={2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.5}
          roughness={0.1}
          distort={distort} // Amount of distortion
          speed={2} // Speed of distortion
          transmission={0.9} // Glass-like transparency
          thickness={1.5}
          ior={1.5}
        />
      </mesh>
    </Float>
  );
}

export default function Philosophy3D() {
  // Use useMemo to generate random positions so they do not change on re-render
  const orbs = useMemo(() => [
    { pos: [0, 0, 0] as [number, number, number], scale: 2.5, color: "#D4AF37", distort: 0.3 }, // Gold Center
    { pos: [-4, 2, -2] as [number, number, number], scale: 1.2, color: "#ffffff", distort: 0.5 },
    { pos: [4, -2, -1] as [number, number, number], scale: 1.5, color: "#2D004B", distort: 0.4 }, // Deep Purple
    { pos: [-3, -3, 1] as [number, number, number], scale: 0.8, color: "#ffffff", distort: 0.6 },
    { pos: [5, 3, 2] as [number, number, number], scale: 1, color: "#1a1a1a", distort: 0.2 },
  ], []);

  return (
    <section id="philosophy" className="relative w-full h-screen bg-[#050505] overflow-hidden flex items-center">
      {/* React Three Fiber Canvas Background */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-auto">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]} className="w-full h-full bg-transparent">
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1.5} />
          <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#D4AF37"/>
          
          {orbs.map((orb, i) => (
            <GlassOrb key={i} position={orb.pos} scale={orb.scale} color={orb.color} distort={orb.distort} />
          ))}

          {/* HDR Environment map for highly realistic reflections on the glass material */}
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* Foreground Typography (Framer Motion) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pointer-events-none">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-20%" }}
           transition={{ duration: 1, ease: "easeOut" }}
           className="max-w-xl"
        >
          <p className="text-accent-gold tracking-[0.2em] text-[10px] sm:text-sm uppercase font-semibold mb-3 drop-shadow-lg">
            Our Philosophy
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-2xl leading-tight">
             Alchemy <br />
             in Motion.
          </h2>
          <div className="glass-panel p-6 sm:p-8 backdrop-blur-md pointer-events-auto">
             <p className="text-white/80 text-base sm:text-lg leading-relaxed">
               AuraMist exists at the intersection of nature and science.
               We extract the purest essence of rare botanicals and suspend them
               in meticulously synthesized glass-like structures.
             </p>
             <p className="text-white/60 text-sm sm:text-base leading-relaxed mt-4">
               The result is a fragrance that is not merely worn, but experienced —
               an invisible aura that adapts, shifts, and leaves an unforgettable
               impression.
             </p>
             
             <button className="mt-8 relative overflow-hidden group border border-white/20 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-white font-medium text-sm sm:text-base">
               <span className="relative z-10">Discover Our Process</span>
               <div className="absolute inset-0 h-full w-full bg-accent-gold transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0" />
             </button>
          </div>
        </motion.div>
      </div>

      {/* Screen gradient overlay so text is very readable even if an orb floats behind it */}
      <div className="absolute inset-y-0 left-0 w-full sm:w-1/2 bg-gradient-to-r from-background via-background/80 to-transparent pointer-events-none z-0 opacity-90 sm:opacity-80" />
    </section>
  );
}
