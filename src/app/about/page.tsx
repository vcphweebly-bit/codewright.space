import { SiteShell } from "@/components/site-shell";

const approach = [
  "Problem-focused development",
  "Clean architecture",
  "Scalable systems",
  "Performance optimization",
];

export default function AboutPage() {
  return (
    <SiteShell>
      <main className="py-14">
        <p className="text-xs tracking-[0.3em] text-[#d5cea3]/60 uppercase">About</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-[#fff7ea]">About</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-[#f8efdf]/68">
          Focused on building efficient, scalable, and maintainable software systems.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <section className="rounded-[1.75rem] border border-[#d5cea3]/10 bg-[#20140f]/72 p-7">
            <h2 className="text-2xl font-medium text-[#fff7ea]">Mission</h2>
            <p className="mt-5 text-base leading-8 text-[#f8efdf]/66">
              Deliver high-performance solutions engineered for real-world applications.
            </p>
          </section>
          <section className="rounded-[1.75rem] border border-[#d5cea3]/10 bg-[#1a110d]/82 p-7">
            <h2 className="text-2xl font-medium text-[#fff7ea]">Approach</h2>
            <ul className="mt-5 space-y-3 text-base leading-7 text-[#f8efdf]/66">
              {approach.map((item) => (
                <li key={item} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#e5c97b]" />{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <p className="mt-12 text-lg font-medium text-[#f1dfae]">We engineer systems. Not just code.</p>
      </main>
    </SiteShell>
  );
}
