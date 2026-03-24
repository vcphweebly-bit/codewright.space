import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

const services = [
  {
    title: "Custom Development",
    text: "End-to-end software development based on client requirements and system specifications.",
  },
  {
    title: "Prebuilt Solutions",
    text: "Ready-to-deploy applications and modules designed for immediate integration.",
  },
  {
    title: "Optimization",
    text: "Performance tuning, debugging, and code-level improvements for existing systems.",
  },
];

export default function Home() {
  return (
    <SiteShell>
      <main className="pb-16 pt-10">
        <section className="grid gap-12 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#e5c97b]/20 bg-[#3c2a21]/45 px-4 py-2 text-sm text-[#f1dfae] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#e5c97b] shadow-[0_0_18px_rgba(229,201,123,0.85)]" />
              Precision in Code. Efficiency in Execution.
            </div>

            <div className="space-y-5">
              <p className="text-xs tracking-[0.32em] text-[#d5cea3]/62 uppercase">
                Home Page
              </p>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.94] tracking-[-0.05em] text-[#fff7ea] sm:text-6xl lg:text-7xl">
                The Realm of Developers
              </h1>
              <p className="max-w-2xl text-base leading-8 text-[#f8efdf]/68 sm:text-lg">
                Custom Software. Engineered Systems. Production-Ready Code.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#e5c97b,#cfa95e)] px-7 py-4 text-sm font-semibold text-[#1f140f] shadow-[0_18px_50px_rgba(207,169,94,0.22)] transition hover:scale-[1.02] hover:brightness-105"
              >
                Request a Project
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border border-[#d5cea3]/18 bg-[#2a1b15]/45 px-7 py-4 text-sm font-semibold text-[#f8efdf]/88 backdrop-blur transition hover:border-[#e5c97b]/40 hover:bg-[#3c2a21]/55"
              >
                Explore Products
              </Link>
              <a
                href="https://datalens.codewright.space"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#e5c97b]/22 bg-[#3a281d]/65 px-7 py-4 text-sm font-semibold text-[#f1dfae] transition hover:border-[#e5c97b]/40 hover:bg-[#4a3325]"
              >
                Open DataLens ↗
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#d5cea3]/12 bg-[#1b110d]/88 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.52)] backdrop-blur-xl">
            <div className="mb-4 text-xs tracking-[0.3em] text-[#d5cea3]/55 uppercase">
              Tech Stack
            </div>
            <div className="space-y-4 text-sm leading-7 text-[#f8efdf]/76">
              <p><span className="text-[#f1dfae]">Frontend:</span> React, Next.js, Tailwind CSS</p>
              <p><span className="text-[#f1dfae]">Backend:</span> Node.js, Flask, Django</p>
              <p><span className="text-[#f1dfae]">Database:</span> PostgreSQL, MongoDB</p>
              <p><span className="text-[#f1dfae]">Deployment:</span> Docker, Cloud, CI/CD Pipelines</p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mb-6 text-xs tracking-[0.3em] text-[#d5cea3]/60 uppercase">Overview</div>
          <div className="rounded-[2rem] border border-[#d5cea3]/10 bg-[#20140f]/72 p-8">
            <p className="max-w-3xl text-base leading-8 text-[#f8efdf]/70 sm:text-lg">
              We design and develop software systems tailored to specific client requirements.
              Our focus is on performance, scalability, and clean architecture. Every solution
              is engineered for reliability and long-term maintainability.
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <div className="text-xs tracking-[0.3em] text-[#d5cea3]/60 uppercase">Services</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#fff7ea] sm:text-4xl">
                Modular, scalable, and performance-driven software solutions.
              </h2>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-[1.75rem] border border-[#d5cea3]/10 bg-[#20140f]/72 p-6 transition hover:-translate-y-1 hover:border-[#e5c97b]/26 hover:bg-[#291b15]/82"
              >
                <div className="mb-5 inline-flex rounded-full border border-[#d5cea3]/10 bg-[#322119]/70 px-3 py-1 text-xs tracking-[0.25em] text-[#d5cea3]/52 uppercase">
                  Service
                </div>
                <h3 className="text-2xl font-medium text-[#fff7ea]">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#f8efdf]/62 sm:text-base">{service.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
