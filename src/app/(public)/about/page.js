import { Section, List } from "@/components/public/ui";
import { PageHero, Values, Process, Cta } from "@/components/public/blocks";

export default function About() {
  return (
    <>
      <PageHero title="About Problixa" text="A technology company that develops and sells software products and digital solutions." />
      <Section title="Our purpose">
        <div className="grid gap-8 md:grid-cols-2">
          <div><h3 className="mb-2 text-2xl">Mission</h3><p>To turn business ideas and problems into useful, reliable software.</p></div>
          <div><h3 className="mb-2 text-2xl">Vision</h3><p>To be a trusted technology partner for growing businesses.</p></div>
        </div>
      </Section>
      <Section title="Our capabilities" tone="bg-beige">
        <List items={["Web and SaaS application development", "Business websites and e-commerce", "Database design and backend APIs", "Power BI, Excel and SQL reporting", "WhatsApp, payment and third-party integrations", "Cloud deployment and maintenance"]} />
      </Section>
      <Values />
      <Process />
      <Cta />
    </>
  );
}
