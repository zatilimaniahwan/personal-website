import { industrialProjects, experiences } from "~/data/portfolio";

export function IndustrialPortfolio() {
  return (
    <main className="w-full overflow-x-clip">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="relative mt-12">
          <div className="absolute left-[7px] top-2 bottom-0 w-px bg-slate-200 sm:left-[11px]" />

          <div className="space-y-12">
            {industrialProjects.map((project) => {
              const experience = experiences.find(
                (item) => item.company === project.company,
              );
              return (
                <article key={project.name} className="relative pl-8 sm:pl-10">
                  <span className="absolute left-0 top-1.5 z-10 h-4 w-4 rounded-full border-[3px] border-blue-600 bg-white sm:left-[4px]" />
                  <div className="mb-4">
                    <span className="text-sm font-semibold text-blue-600">
                      {experience?.period}
                    </span>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {project.company}
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:border-blue-200 hover:shadow-lg">
                    {project.image && (
                      <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                        <img
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </div>
                    )}

                    <div className="p-5 sm:p-7">
                      <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                        {project.category}
                      </span>

                      <h3 className="mt-2 text-xl font-bold text-slate-900">
                        {project.name}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-600">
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
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
