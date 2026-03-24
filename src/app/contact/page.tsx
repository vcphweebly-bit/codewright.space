import { SiteShell } from "@/components/site-shell";

export default function ContactPage() {
  return (
    <SiteShell>
      <main className="py-14">
        <p className="text-xs tracking-[0.3em] text-[#d5cea3]/60 uppercase">Contact</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-[#fff7ea]">Initiate a Project</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-[#f8efdf]/68">
          Provide detailed requirements for accurate system design and development.
        </p>

        <section className="mt-12 rounded-[2rem] border border-[#d5cea3]/10 bg-[#20140f]/72 p-8">
          <form className="grid gap-5 md:grid-cols-2">
            {[
              ["Name", "text"],
              ["Email", "email"],
              ["Project Type", "text"],
            ].map(([label, type]) => (
              <label key={label} className="block text-sm text-[#f8efdf]/70">
                <span className="mb-2 block">{label}</span>
                <input type={type} className="w-full rounded-2xl border border-[#d5cea3]/12 bg-[#160d09] px-4 py-3 text-[#fff7ea] outline-none" />
              </label>
            ))}
            <label className="block text-sm text-[#f8efdf]/70 md:col-span-2">
              <span className="mb-2 block">Requirements</span>
              <textarea rows={6} className="w-full rounded-2xl border border-[#d5cea3]/12 bg-[#160d09] px-4 py-3 text-[#fff7ea] outline-none" />
            </label>
            <div className="md:col-span-2 flex items-center justify-between gap-4">
              <p className="text-sm text-[#f8efdf]/56">Response Time: Within 24 hours</p>
              <button type="submit" className="rounded-full bg-[linear-gradient(135deg,#e5c97b,#cfa95e)] px-6 py-3 text-sm font-semibold text-[#1f140f]">
                Request a Project
              </button>
            </div>
          </form>
        </section>
      </main>
    </SiteShell>
  );
}
