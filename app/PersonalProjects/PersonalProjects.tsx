import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { personalProjects } from "~/data/portfolio";
import { FolderCode, SlidersHorizontal, X, ChevronDown } from "lucide-react";

export function PersonalProjects() {
  const reduceMotion = useReducedMotion();

  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedStack, setSelectedStack] = useState("all");

  const years = useMemo<string[]>(
    () =>
      Array.from(
        new Set(
          personalProjects.flatMap(
            (project) => project.period.match(/\b(?:19|20)\d{2}\b/g) ?? [],
          ),
        ),
      ).sort((a, b) => Number(b) - Number(a)),
    [],
  );

  const primaryStacks = useMemo(
    () =>
      Array.from(
        new Set(
          personalProjects
            .map((project) => project.technologies[0])
            .filter((technology): technology is string => Boolean(technology)),
        ),
      ).sort(),
    [],
  );

  const filteredProjects = useMemo(() => {
    return personalProjects.filter((project) => {
      const projectYears: string[] =
        project.period.match(/\b(?:19|20)\d{2}\b/g) ?? [];

      const matchesYear =
        selectedYear === "all" || projectYears.includes(selectedYear);
      const primaryStack = project.technologies[0];

      const matchesStack =
        selectedStack === "all" || primaryStack === selectedStack;

      return matchesYear && matchesStack;
    });
  }, [selectedYear, selectedStack]);

  const hasActiveFilters = selectedYear !== "all" || selectedStack !== "all";

  const clearFilters = () => {
    setSelectedYear("all");
    setSelectedStack("all");
  };

  const projectVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <main className="w-full overflow-x-clip">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={20} className="text-blue-600" />

                <h2 className="font-semibold text-slate-900">Filters</h2>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-medium text-blue-600 transition hover:text-blue-700"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="mt-7">
              <label
                htmlFor="project-year"
                className="mb-3 block text-sm font-semibold text-slate-700"
              >
                Starting Year
              </label>

              <div className="relative">
                <select
                  id="project-year"
                  value={selectedYear}
                  onChange={(event) => setSelectedYear(event.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-4 pr-12 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="all">All years</option>

                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={18}
                  strokeWidth={2}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
                />
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="project-stack"
                className="mb-3 block text-sm font-semibold text-slate-700"
              >
                Primary Tech Stack
              </label>

              <div className="relative">
                <select
                  id="project-stack"
                  value={selectedStack}
                  onChange={(event) => setSelectedStack(event.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-4 pr-12 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="all">All technologies</option>

                  {primaryStacks.map((stack) => (
                    <option key={stack} value={stack}>
                      {stack}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={18}
                  strokeWidth={2}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
                />
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-xs leading-6 text-slate-500">
                Technology filters use the primary stack listed for each
                project.
              </p>
            </div>
          </aside>
          <section className="min-w-0">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Personal Projects
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Explore my independent projects and research.
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "Project" : "Projects"}
              </span>
            </div>

            {/* Active filter tags */}
            {hasActiveFilters && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {selectedYear !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedYear("all")}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200"
                  >
                    {selectedYear}
                    <X size={13} />
                  </button>
                )}

                {selectedStack !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedStack("all")}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200"
                  >
                    {selectedStack}
                    <X size={13} />
                  </button>
                )}
              </div>
            )}

            {filteredProjects.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2">
                {filteredProjects.map((project) => (
                  <motion.article
                    key={project.name}
                    variants={projectVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{
                      once: false,
                      amount: 0.15,
                    }}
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

                    <p className="mt-3 flex-1 text-sm leading-7 text-justify text-slate-600">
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
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
                <FolderCode size={32} className="mx-auto text-slate-400" />

                <h3 className="mt-4 font-semibold text-slate-900">
                  No projects found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your year or technology filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
