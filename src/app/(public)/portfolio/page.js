import Link from "next/link";
import { Section } from "@/components/public/ui";
import { PageHero, Cta } from "@/components/public/blocks";
import { projects } from "@/data/portfolio";

export default function Portfolio() {
  return (
    <>
      <PageHero title="Portfolio" text="A closer look at what we have built and the problems it solves." />
      <Section>
        {projects.map((p) => (
          <Link key={p.slug} href={`/portfolio/${p.slug}`} className="fill grid gap-3 border-b border-stone px-3 py-10 md:grid-cols-3">
            <h2 className="text-3xl">{p.name}</h2>
            <p className="text-lg">{p.overview}</p>
            <p className="md:justify-self-end">{p.type} →</p>
          </Link>
        ))}
      </Section>
      <Cta />
    </>
  );
}