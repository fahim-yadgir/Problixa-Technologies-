"use client";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { products } from "@/data/products";
import Waves from "./Waves";

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate">
      <Waves />
      <motion.div className="wrap grid items-end gap-12 py-20 lg:grid-cols-[3fr_2fr]" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="min-w-0">
          <h1 className="text-4xl leading-[1.1] sm:text-5xl md:text-7xl">Turning Ideas Into <span className="underline decoration-clay decoration-4 underline-offset-8">Powerful</span> Digital Solutions.</h1>
          <p className="mt-8 max-w-xl text-lg">Problixa builds software products, websites, data dashboards and business management systems, from first idea to launch.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className="btn">Explore Our Services</Link>
            <Link href="/contact" className="btn-line">Let's Talk</Link>
          </div>
        </div>
        <div className="border-t-2 border-ink bg-cream/85">
          <p className="py-3 font-semibold">Built by Problixa</p>
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="fill flex items-center gap-4 border-t border-stone px-2 py-4">
              {p.image
                ? <img src={p.image} alt="" className="h-12 w-12 rounded" />
                : <span className="grid h-12 w-12 place-items-center rounded bg-mist font-bold">{p.name[0]}</span>}
              <span className="flex-1"><span className="block text-xl font-semibold">{p.name}</span><span className="text-sm">{p.status}</span></span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </motion.div>
      </div>
    </MotionConfig>
  );
}