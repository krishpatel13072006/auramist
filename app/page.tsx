import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="font-sans">
      <Navbar />
      <Hero />
      
      {/* Spacer to demonstrate unpinning / end of hero section */}
      <section className="relative w-full h-screen bg-[#050505] flex items-center justify-center border-t border-white/10">
        <div className="text-center max-w-2xl px-6">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-accent-gold mb-6">
            The Journey Continues
          </h2>
          <p className="text-white/60 text-lg">
            This section marks the end of the scrollytelling hero sequence. 
            The canvas gracefully unpins, giving way to the rest of the 
            immersive AuraMist experience.
          </p>
        </div>
      </section>
    </main>
  );
}
