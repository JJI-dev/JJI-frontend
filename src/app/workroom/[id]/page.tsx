import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import ScrollReveal from "@/components/ScrollReveal";
import { portfolioProjects, portfolioTypeLabel } from "@/data/portfolio";

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = portfolioProjects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  return (
    <PageShell>
      <main className="max-w-[1920px] mx-auto px-[var(--px)]">
        <ScrollReveal className="pb-10 md:pb-14 border-b border-black">
          <section>
            <div className="mb-8 flex justify-between items-start gap-4">
              <Link href="/workroom" className="text-sm font-bold uppercase tracking-widest hover:opacity-60">
                ← Back
              </Link>
              <span className="text-[11px] font-bold border border-black px-2 py-1 uppercase">Project Case Study</span>
            </div>

            <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
              {project.year} / {portfolioTypeLabel[project.type]} / {project.category}
            </p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase break-words leading-[0.9]">
              {project.title}
            </h1>
          </section>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pt-10 md:pt-16">
          <ScrollReveal className="md:col-span-4 space-y-10" delay={0.06}>
            <aside>
              <div>
                <h2 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Overview</h2>
                <p className="text-lg font-medium leading-relaxed">{project.description}</p>
              </div>

              <div className="space-y-4">
                {project.overview.map((line) => (
                  <p key={line} className="text-base leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-200">
                <div>
                  <h3 className="text-[11px] font-bold uppercase text-gray-400 mb-2">Duration</h3>
                  <p className="text-sm font-bold">{project.period}</p>
                </div>
                <div>
                  <h3 className="text-[11px] font-bold uppercase text-gray-400 mb-2">My Role</h3>
                  <p className="text-sm font-bold">{project.role}</p>
                </div>
                <div className="col-span-2">
                  <h3 className="text-[11px] font-bold uppercase text-gray-400 mb-2">Tech / Tools</h3>
                  <p className="text-sm font-bold">{project.tech}</p>
                </div>
              </div>
            </aside>
          </ScrollReveal>

          <ScrollReveal className="md:col-span-8 space-y-4 md:space-y-6" delay={0.12}>
            <section>
              <div className="aspect-video bg-gray-100 flex items-center justify-center overflow-hidden">
                <span className="text-gray-300 font-bold uppercase tracking-[0.5em]">Main Preview</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4 md:mt-6">
                <div className="aspect-square bg-gray-100 flex items-center justify-center tracking-widest text-gray-300 uppercase">
                  Process 01
                </div>
                <div className="aspect-square bg-gray-100 flex items-center justify-center tracking-widest text-gray-300 uppercase">
                  Process 02
                </div>
              </div>
            </section>
          </ScrollReveal>
        </div>
      </main>
    </PageShell>
  );
}
