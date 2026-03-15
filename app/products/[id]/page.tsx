import { notFound } from "next/navigation";
import { products } from "@/lib/productData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductHero from "@/components/Products/ProductHero";
import ProductStory from "@/components/Products/ProductStory";
import ProductStats from "@/components/Products/ProductStats";

// Generating static params for all products to ensure fast performance
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    notFound();
  }

  return (
    <main className="bg-black min-h-screen text-white">
      <Navbar />
      
      <article>
        <ProductHero product={product} />
        <ProductStory product={product} />
        <ProductStats product={product} />
      </article>

      <Footer />
    </main>
  );
}
