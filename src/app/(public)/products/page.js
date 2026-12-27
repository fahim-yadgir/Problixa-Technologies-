import { Section, Grid, ProductCard } from "@/components/public/ui";
import { PageHero, Cta } from "@/components/public/blocks";
import { products } from "@/data/products";

export default function Products() {
  return (
    <>
      <PageHero title="Our products" text="Software built by Problixa for real business operations." />
      <Section><Grid>{products.map((p) => <ProductCard key={p.slug} p={p} />)}</Grid></Section>
      <Cta />
    </>
  );
}
