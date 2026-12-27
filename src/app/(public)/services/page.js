import { Section, Services } from "@/components/public/ui";
import { PageHero, Process, Faq, Cta } from "@/components/public/blocks";

export default function Page() {
  return (
    <>
      <PageHero title="Our services" text="From a single website to a complete business system, we design, build and support it." />
      <Section><Services /></Section>
      <Process />
      <Faq />
      <Cta />
    </>
  );
}
