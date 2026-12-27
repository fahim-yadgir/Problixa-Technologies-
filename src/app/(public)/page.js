import Link from "next/link";
import Hero from "@/components/public/Hero";
import { Section, Services, ProductCard, Grid } from "@/components/public/ui";
import { Values, Process, Faq, Cta } from "@/components/public/blocks";
import { products } from "@/data/products";

export default function Home() {
  return (
    <>
      <Hero />
      <Section title="What we do" tone="bg-beige"><Services /></Section>
      <Section title="Our products">
        <Grid>{products.map((p) => <ProductCard key={p.slug} p={p} />)}</Grid>
        <Link href="/products" className="btn-line mt-8">View all products</Link>
      </Section>
      <Values />
      <Process />
      <Faq />
      <Cta />
    </>
  );
}
