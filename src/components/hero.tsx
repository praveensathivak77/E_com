import Link from "next/link";
import { ArrowRight, Gem } from "lucide-react";
import { products } from "@/data/products";
import { ProductImage } from "./product-image";

export function Hero() {
  const featured = products[0];

  return (
    <section className="relative min-h-screen overflow-hidden px-5 pt-32 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_24%,rgba(255,61,31,.24),transparent_32rem),linear-gradient(180deg,rgba(5,6,8,.7),#050608_92%)]" />
      <div className="hero-spotlight pointer-events-none absolute right-[8%] top-24 -z-10 h-72 w-72 rounded-full" />
      <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-8 lg:grid-cols-[.92fr_1.08fr]">
        <div data-reveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[.28em] text-champagne">
            <Gem size={14} /> premium corporate gifting
          </div>
          <h1 className="text-balance font-display text-6xl leading-[.95] text-white md:text-8xl xl:text-9xl">
            Merchandise with championship energy.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/68">
            Build luxury employee kits, event drops, and sports-inspired branded products with real product visuals and AI-guided recommendations.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="#products" className="magnetic inline-flex items-center gap-2 rounded-md bg-white px-5 py-4 font-semibold text-carbon">
              Explore products <ArrowRight size={18} />
            </Link>
            <Link href="#assistant" className="magnetic inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 py-4 font-semibold text-white">
              Ask AI assistant
            </Link>
          </div>
        </div>
        <div data-reveal className="cinematic-frame group relative min-h-[44vh] overflow-hidden rounded-lg border border-white/10 bg-black/30 p-3 shadow-gold">
          <ProductImage product={featured} priority className="h-[520px] min-h-[44vh]" />
          <div className="pointer-events-none absolute bottom-7 left-7 right-7">
            <p className="text-xs uppercase tracking-[.26em] text-champagne">{featured.category}</p>
            <h2 className="mt-2 text-3xl font-semibold">{featured.name}</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
