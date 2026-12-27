import Link from "next/link";
import { Code2, Layers, Globe, ChartColumn, Workflow, Cloud } from "lucide-react";
import { services } from "@/data/site";

// One entry per service: icon, width on desktop, light theme colour
const style = [
  [Code2, "md:col-span-4", "bg-peach"],
  [Layers, "md:col-span-2", "bg-mist"],
  [Globe, "md:col-span-2", "bg-beige"],
  [ChartColumn, "md:col-span-4", "bg-mist"],
  [Workflow, "md:col-span-3", "bg-beige"],
  [Cloud, "md:col-span-3", "bg-peach"],
];

export default function Services() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
      {services.map(([name, items, about], i) => {
        const [Icon, span, tone] = style[i % style.length];
        return (
          <Link key={name} href="/contact" className={`tile group flex flex-col rounded-2xl border border-transparent p-4 hover:border-clay md:rounded-3xl md:p-8 ${span} ${tone}`}>
            <span className="grid h-9 w-9 place-items-center md:h-12 md:w-12 rounded-full bg-cream transition-transform group-hover:rotate-12"><Icon size={22} /></span>
            <h3 className="mt-3 text-base leading-tight md:mt-6 md:text-2xl">{name}</h3>
            <p className="mt-2 flex-1 text-sm md:text-base">{about}</p>
            <ul className="mt-6 hidden flex-wrap gap-2 md:flex">
              {items.map((item) => <li key={item} className="rounded-full bg-cream px-3 py-1 text-sm">{item}</li>)}
            </ul>
          </Link>
        );
      })}
    </div>
  );
}