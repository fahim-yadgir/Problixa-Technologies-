import { Section } from "@/components/public/ui";

export default function Contact() {
  const field = "block w-full rounded-md border border-stone bg-white p-3";
  return (
    <Section title="Contact us">
      <form className="max-w-xl space-y-4">
        {["Name", "Email", "Subject"].map((f) => <label key={f} className="block">{f}<input type={f === "Email" ? "email" : "text"} className={field} /></label>)}
        <label className="block">Message<textarea rows={5} className={field} /></label>
        <button type="button" disabled className="btn opacity-50">Send message</button>
        <p>The form isn't connected yet. Email us at [add email].</p>
      </form>
      <p className="mt-8">Phone: [add phone]<br />Social links: [add links]</p>
    </Section>
  );
}
