import Link from "next/link";
import Reveal from "./Reveal";

export function Section({ title, tone = "", children }) {
  return (
    <section className={`py-12 md:py-16 ${tone}`}>
      <Reveal className="wrap">
        {title && <h2 className="mb-8 text-3xl">{title}</h2>}
        {children}
      </Reveal>
    </section>
  );
}

export function ProductCard({ p }) {
  const main = p.appUrl || `/products/${p.slug}`;
  return (
    <article className="flex flex-col rounded-lg border border-stone/50 bg-cream p-6 transition hover:border-clay">
      <a href={main} className="group">
        {p.image
          ? <img src={p.image} alt="" className="mb-4 h-12 w-12 rounded" />
          : <span className="mb-4 grid h-12 w-12 place-items-center rounded bg-sage text-xl font-bold">{p.name[0]}</span>}
        <h3 className="text-xl group-hover:underline">{p.name}</h3>
      </a>
      <p className="mt-1 text-sm">{p.category}, {p.status}</p>
      <p className="mt-3 flex-1">{p.description}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        {p.appUrl && <a href={p.appUrl} className="btn text-center">Visit app</a>}
        <Link href={`/products/${p.slug}`} className="btn-line text-center">Explore details</Link>
      </div>
    </article>
  );
}

export const Grid = ({ children }) => <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{children}</div>;

export const List = ({ items }) => <ul className="list-disc space-y-1 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export { default as Services } from "./Services";