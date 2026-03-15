import HeroCanvas from "./HeroCanvas";
import HeroTextOverlays from "./HeroTextOverlays";

export default function Hero() {
  return (
    // We make the relative wrapper 500vh to give 400vh worth of scrolling distance
    // The canvas inside is sticky, and the overlays map to the scroll progression.
    <section className="relative w-full h-[500vh] bg-background">
      <HeroCanvas />
      <HeroTextOverlays />
    </section>
  );
}
