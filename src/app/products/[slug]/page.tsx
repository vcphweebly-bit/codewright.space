import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

const productMap: Record<string, { name: string; stack: string }> = {
  "workflow-core": { name: "Workflow Core", stack: "Next.js, Node.js, PostgreSQL" },
  "ops-dashboard": { name: "Ops Dashboard", stack: "React, Flask, PostgreSQL" },
  "automation-kit": { name: "Automation Kit", stack: "Python, Node.js, Docker" },
};

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productMap[slug] ?? {
    name: slug.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase()),
    stack: "Technologies Used",
  };

  return (
    <SiteShell>
      <main className="py-14">
        <p className="text-xs tracking-[0.3em] text-[#d5cea3]/60 uppercase">Product Detail</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-[#fff7ea]">{product.name}</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-[#f8efdf]/68">
          A scalable and optimized solution designed for specific operational requirements.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <section className="rounded-[1.75rem] border border-[#d5cea3]/10 bg-[#20140f]/72 p-7">
            <h2 className="text-2xl font-medium text-[#fff7ea]">Features</h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#f8efdf]/66 sm:text-base">
              {[
                "Modular architecture",
                "Optimized algorithms",
                "Scalable backend",
                "Easy deployment",
              ].map((item) => (
                <li key={item} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#e5c97b]" />{item}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-[1.75rem] border border-[#d5cea3]/10 bg-[#1a110d]/82 p-7">
            <h2 className="text-2xl font-medium text-[#fff7ea]">Tech Stack</h2>
            <p className="mt-5 text-base leading-8 text-[#f8efdf]/68">{product.stack}</p>
            <h2 className="mt-8 text-2xl font-medium text-[#fff7ea]">Use Cases</h2>
            <p className="mt-5 text-base leading-8 text-[#f8efdf]/68">Startups · Developers · Business systems</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-full bg-[linear-gradient(135deg,#e5c97b,#cfa95e)] px-5 py-3 text-sm font-semibold text-[#1f140f]">Buy Now</Link>
              <Link href="/contact" className="rounded-full border border-[#e5c97b]/25 px-5 py-3 text-sm font-medium text-[#f1dfae]">Request Customization</Link>
            </div>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
