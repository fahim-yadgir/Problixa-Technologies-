import { notFound } from "next/navigation";
import { Section, List } from "@/components/public/ui";
import { products, getProduct } from "@/data/products";

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export default async function Product({ params }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return (
    <Section title={p.name}>
      {p.image && <img src={p.image} alt={`${p.name} logo`} className="mb-4 h-20 w-20 rounded" />}
      <p>{p.category}, {p.status}</p>
      <p className="my-6 max-w-2xl text-lg">{p.description}</p>
      <h3 className="mb-2 text-xl">Features</h3><List items={p.features} />
      {p.benefits && <><h3 className="mt-6 text-xl">Benefits</h3><List items={p.benefits} /></>}
      {p.images?.map((src) => <img key={src} src={src} alt={p.name} className="mt-6 max-w-full" />)}
      {p.appUrl && <a href={p.appUrl} className="btn mt-8">Visit Application</a>}
    </Section>
  );
}