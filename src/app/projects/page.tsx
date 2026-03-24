import { SiteShell } from "@/components/site-shell";

const projects = [
  { name: "Operations Engine", stack: "Next.js, PostgreSQL, Docker" },
  { name: "Analytics Console", stack: "React, Flask, MongoDB" },
  { name: "Automation Relay", stack: "Node.js, Python, CI/CD" },
];

export default function ProjectsPage() {
  return (
    <SiteShell>
      <main className="py-14">
        <p className="text-xs tracking-[0.3em] text-[#d5cea3]/60 uppercase">Projects</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-[#fff7ea]">Projects</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-[#f8efdf]/68">
          Engineered systems and deployed solutions.
        </p>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.name} className="rounded-[1.75rem] border border-[#d5cea3]/10 bg-[#20140f]/72 p-6">
              <h2 className="text-2xl font-medium text-[#fff7ea]">{project.name}</h2>
              <p className="mt-4 text-sm leading-7 text-[#f8efdf]/64">
                System designed to solve specific operational problems with optimized logic.
              </p>
              <p className="mt-4 text-sm text-[#f8efdf]/70"><span className="text-[#f1dfae]">Tech Stack:</span> {project.stack}</p>
              <div className="mt-5 text-sm text-[#f8efdf]/64">
                <div className="text-[#f1dfae]">Highlights</div>
                <ul className="mt-2 space-y-1">
                  <li>Improved performance</li>
                  <li>Efficient data handling</li>
                  <li>Scalable structure</li>
                </ul>
              </div>
            </article>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
