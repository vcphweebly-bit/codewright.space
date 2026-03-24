import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

const products = [
  { slug: "workflow-core", name: "Workflow Core", stack: "Next.js, Node.js, PostgreSQL", price: "$499" },
  { slug: "ops-dashboard", name: "Ops Dashboard", stack: "React, Flask, PostgreSQL", price: "$799" },
  { slug: "automation-kit", name: "Automation Kit", stack: "Python, Node.js, Docker", price: "$299" },
];

const categories = [
  ["Web Templates", "Responsive and optimized frontend systems."],
  ["Automation Scripts", "Prebuilt scripts for workflows and data processing."],
  ["Dashboards", "Data visualization and analytics systems."],
];

export default function ProductsPage() {
  return (
    <SiteShell>
      <main className="py-14">
        <p className="text-xs tracking-[0.3em] text-[#d5cea3]/60 uppercase">Products</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-[#fff7ea]">Products</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-[#f8efdf]/68">
          Production-ready solutions for rapid deployment.
        </p>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {categories.map(([title, text]) => (
            <section key={title} className="rounded-[1.75rem] border border-[#d5cea3]/10 bg-[#20140f]/72 p-6">
              <h2 className="text-2xl font-medium text-[#fff7ea]">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#f8efdf]/64">{text}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.slug} className="rounded-[1.75rem] border border-[#d5cea3]/10 bg-[#1a110d]/82 p-6">
              <h3 className="text-2xl font-medium text-[#fff7ea]">{product.name}</h3>
              <p className="mt-4 text-sm leading-7 text-[#f8efdf]/64">
                High-performance system designed for efficient execution.
              </p>
              <div className="mt-5 space-y-2 text-sm text-[#f8efdf]/70">
                <p><span className="text-[#f1dfae]">Tech Stack:</span> {product.stack}</p>
                <div>
                  <div className="text-[#f1dfae]">Features:</div>
                  <ul className="mt-2 space-y-1">
                    <li>Modular structure</li>
                    <li>Optimized performance</li>
                    <li>Easy integration</li>
                  </ul>
                </div>
                <p><span className="text-[#f1dfae]">Price:</span> {product.price}</p>
              </div>
              <Link href={`/products/${product.slug}`} className="mt-6 inline-flex rounded-full border border-[#e5c97b]/25 px-5 py-3 text-sm font-medium text-[#f1dfae] transition hover:bg-[#2b1c16]">
                View Details
              </Link>
            </article>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
