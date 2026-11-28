import { CheckCircle2, ExternalLink } from 'lucide-react';
import { projects } from '@/data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-navy-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">Projects</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            Selected work
          </h2>
          <p className="mt-4 text-lg text-navy-600">
            Real projects across SQL, Excel, and full analysis pipelines.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className={`group flex flex-col rounded-2xl border border-navy-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-navy-900/10 ${
                i === projects.length - 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-navy-950">{project.title}</h3>
                  {project.role && (
                    <p className="mt-1 text-sm font-medium text-teal-600">{project.role}</p>
                  )}
                </div>
                <span className="shrink-0 rounded-full bg-navy-950 px-3 py-1 text-xs font-semibold text-white">
                  0{i + 1}
                </span>
              </div>

              <p className="mt-4 leading-relaxed text-navy-700">{project.description}</p>

              {project.stats && (
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {project.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg bg-navy-950 px-3 py-3 text-center"
                    >
                      <p className="text-lg font-bold text-teal-300">{stat.value}</p>
                      <p className="mt-0.5 text-[11px] leading-tight text-navy-300">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {project.findings && (
                <div className="mt-6">
                  <p className="text-sm font-semibold uppercase tracking-wide text-navy-500">
                    Key Findings
                  </p>
                  <ul className="mt-3 space-y-2">
                    {project.findings.map((finding) => (
                      <li key={finding} className="flex gap-2.5 text-sm leading-relaxed text-navy-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        {finding}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-auto pt-6">
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-navy-200 bg-navy-50 px-3 py-1 text-xs font-medium text-navy-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-950 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-teal-500 hover:text-navy-950 sm:w-auto"
                >
                  View Project
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
