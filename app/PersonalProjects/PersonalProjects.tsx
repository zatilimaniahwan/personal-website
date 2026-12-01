import { personalProjects } from "~/data/portfolio";
import SectionHeading from "~/components/SectionHeading";
import { FolderCode } from "lucide-react";

export function PersonalProjects() {
  return (
    <main className="w-full overflow-x-clip">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="relative mt-12">
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {personalProjects.map((project) => (
              <article
                key={project.name}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <FolderCode size={22} />
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    {project.status && (
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          project.status === "Completed"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {project.status}
                      </span>
                    )}

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {project.period}
                    </span>
                  </div>
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {project.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  {project.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
