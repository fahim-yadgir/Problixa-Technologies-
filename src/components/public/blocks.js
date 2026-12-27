import Link from "next/link";
import { Section, Grid } from "./ui";
import { values, faqs, steps } from "@/data/site";

export function PageHero({ title, text }) {
  return (
    <div className="wrap pt-20 pb-4">
      <div className="grid items-end gap-6 border-b-2 border-ink pb-10 md:grid-cols-2">
        <h1 className="text-4xl sm:text-5xl md:text-7xl">{title}</h1>
        <p className="max-w-md text-lg md:justify-self-end">{text}</p>
      </div>
    </div>
  );
}

export const Values = () => (
  <Section title="Why choose Problixa">
    <p className="-mt-4 mb-10 max-w-2xl text-lg">Good software should save time and be easy to use. This is what we focus on when we work with you.</p>
    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {values.map(([t, d]) => <div key={t} className="fill border-t-2 border-clay px-2 py-5"><h3 className="mb-2 text-xl">{t}</h3><p>{d}</p></div>)}
    </div>
  </Section>
);

export const Process = () => (
  <Section title="How we work" tone="bg-beige">
    <ol>
      {steps.map(([t, d, out], i) => (
        <li key={t} className="grid gap-3 border-t border-stone py-8 md:grid-cols-[1fr_2fr_1fr]">
          <h3 className="text-2xl"><span className="mr-3 text-clay">{i + 1}</span>{t}</h3>
          <p className="text-lg">{d}</p>
          <ul>{out.map((o) => <li key={o}>{o}</li>)}</ul>
        </li>
      ))}
    </ol>
  </Section>
);

export const Faq = () => (
  <Section title="Frequently asked questions">
    <div className="max-w-3xl">
      {faqs.map(([q, a]) => <details key={q} className="border-b border-stone py-4"><summary className="cursor-pointer text-lg font-semibold">{q}</summary><p className="mt-2">{a}</p></details>)}
    </div>
  </Section>
);

export const Cta = () => (
  <div className="wrap py-12 md:py-16">
    <div className="grid gap-8 rounded-3xl bg-mist p-8 md:grid-cols-2 md:items-center md:p-12">
      <div><h2 className="text-3xl md:text-4xl">Let’s build what your business needs</h2><p className="mt-3 text-lg">Share your idea or problem, and we will discuss how software can help.</p></div>
      <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
        <Link href="/contact" className="btn">Start a conversation</Link>
        <Link href="/products" className="btn-line">See our products</Link>
      </div>
    </div>
  </div>
);