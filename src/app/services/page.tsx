import { SiteShell } from "@/components/site-shell";

const services = [
  {
    title: "Custom Software Development",
    points: [
      "Requirement analysis and system planning.",
      "Architecture design and structured development.",
      "Testing, deployment, and optimization.",
      "Clean, maintainable, and scalable codebase.",
    ],
  },
  {
    title: "API Development",
    points: [
      "REST and GraphQL API design.",
      "Secure and efficient data exchange.",
      "Scalable backend communication systems.",
    ],
  },
  {
    title: "Automation Systems",
    points: [
      "Task automation scripts and workflows.",
      "Process optimization and execution efficiency.",
      "Reduction of manual operations.",
    ],
  },
  {
    title: "Performance Optimization",
    points: [
      "System bottleneck identification.",
      "Algorithm and query optimization.",
      "Improved execution speed and efficiency.",
    ],
  },
  {
    title: "Bug Fixing and Refactoring",
    points: [
      "Error detection and resolution.",
      "Legacy code restructuring.",
      "Improved readability and performance.",
    ],
  },
];

export default function ServicesPage() {
  return (
    <SiteShell>
      <main className="py-14">
        <p className="text-xs tracking-[0.3em] text-[#d5cea3]/60 uppercase">Services</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-[#fff7ea]">Services</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-[#f8efdf]/68">
          Modular, scalable, and performance-driven software solutions.
        </p>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {services.map((service) => (
            <section key={service.title} className="rounded-[1.75rem] border border-[#d5cea3]/10 bg-[#20140f]/72 p-7">
              <h2 className="text-2xl font-medium text-[#fff7ea]">{service.title}</h2>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#f8efdf]/66 sm:text-base">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#e5c97b]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
