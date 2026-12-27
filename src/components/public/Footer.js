import Link from "next/link";
import Logo from "./Logo";
import { nav, services } from "@/data/site";
import { products } from "@/data/products";

export default function Footer() {
  return (
    <footer className="bg-ink py-12 text-cream">
      <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div><Logo /><p className="mt-2">Turning Ideas Into Powerful Digital Solutions.</p></div>
        <div><p className="mb-2 font-bold">Quick links</p>{nav.map(([l, h]) => <Link key={h} href={h} className="block">{l}</Link>)}</div>
        <div><p className="mb-2 font-bold">Services</p>{services.map(([n]) => <Link key={n} href="/services" className="block">{n}</Link>)}</div>
        <div>
          <p className="mb-2 font-bold">Products</p>
          {products.map((p) => <Link key={p.slug} href={`/products/${p.slug}`} className="block">{p.name}</Link>)}
          <p className="mt-4">Email: problixatechnologies@gmail.com<br />Phone: [add phone]</p>
        </div>
      </div>
      <p className="wrap mt-8">© {new Date().getFullYear()} Problixa</p>
    </footer>
  );
}
