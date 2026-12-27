import { notFound } from "next/navigation";
import { Section, List } from "@/components/public/ui";
import { projects, getProject } from "@/data/portfolio";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function Project({ params }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <Section title={p.name}>
      <p className="text-lg">{p.overview}</p>
      {[["Problem", p.problem], ["Solution", p.solution]].map(([t, d]) => <div key={t} className="mt-6"><h3 className="text-xl">{t}</h3><p>{d}</p></div>)}
      <h3 className="mt-6 text-xl">Features</h3><List items={p.features} />
      <h3 className="mt-6 text-xl">Technologies</h3><List items={p.tech} />
      {p.screenshots.map((src) => <img key={src} src={src} alt={p.name} className="mt-6 max-w-full" />)}
      {p.liveUrl && <a href={p.liveUrl} className="btn mt-8">View live project</a>}
    </Section>
  );
}
