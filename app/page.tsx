import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/Products/ProductShowcase";
import Philosophy3D from "@/components/Philosophy/Philosophy3D";
import BoutiqueGrid from "@/components/Boutique/BoutiqueGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="font-sans antialiased bg-background">
      <Navbar />
      <Hero />
      <ProductShowcase />
      <Philosophy3D />
      <BoutiqueGrid />
      <Footer />
    </main>
  );
}
