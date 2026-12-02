import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { industrialProjects, experiences } from "~/data/portfolio";
import { SlidersHorizontal, ChevronDown, X, FolderCode } from "lucide-react";

export function IndustrialPortfolio() {
  const reduceMotion = useReducedMotion();

  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedStack, setSelectedStack] = useState("all");
  const [selectedCompany, setSelectedCompany] = useState("all");

  const resultsRef = useRef<HTMLElement>(null);

  const previousFilters = useRef({
    year: selectedYear,
    stack: selectedStack,
    company: selectedCompany,
  });

  const getExperience = (company: string) =>
    experiences.find((item) => item.company === company);

  const years = useMemo<string[]>(() => {
    const projectYears = industrialProjects.flatMap((project) => {
      const period = getExperience(project.company)?.period ?? "";
      return period.match(/\b(?:19|20)\d{2}\b/g) ?? [];
    });

    return [...new Set(projectYears)].sort((a, b) => Number(b) - Number(a));
  }, []);

  const primaryStacks = useMemo<string[]>(
    () =>
      [
        ...new Set(
          industrialProjects
            .map((project) => project.technologies[0])
            .filter((technology): technology is string => Boolean(technology)),
        ),
      ].sort(),
    [],
  );

  const companies = useMemo<string[]>(
    () =>
      [...new Set(industrialProjects.map((project) => project.company))].sort(),
    [],
  );

  const filteredProjects = useMemo(
    () =>
      industrialProjects.filter((project) => {
        const period = getExperience(project.company)?.period ?? "";

        const projectYears: string[] =
          period.match(/\b(?:19|20)\d{2}\b/g) ?? [];

        const primaryStack = project.technologies[0];

        const matchesYear =
          selectedYear === "all" || projectYears.includes(selectedYear);

        const matchesStack =
          selectedStack === "all" || primaryStack === selectedStack;

        const matchesCompany =
          selectedCompany === "all" || project.company === selectedCompany;

        return matchesYear && matchesStack && matchesCompany;
      }),
    [selectedYear, selectedStack, selectedCompany],
  );

  useEffect(() => {
    const filtersChanged =
      previousFilters.current.year !== selectedYear ||
      previousFilters.current.stack !== selectedStack ||
      previousFilters.current.company !== selectedCompany;

    previousFilters.current = {
      year: selectedYear,
      stack: selectedStack,
      company: selectedCompany,
    };

    if (!filtersChanged) return;

    resultsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [selectedYear, selectedStack, selectedCompany]);

  const hasActiveFilters =
    selectedYear !== "all" ||
    selectedStack !== "all" ||
    selectedCompany !== "all";

  const clearFilters = () => {
    setSelectedYear("all");
    setSelectedStack("all");
    setSelectedCompany("all");
  };

  const projectVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : Math.min(index * 0.08, 0.24),
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  const selectClassName =
    "w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-4 pr-12 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const FilterSelect = ({
    id,
    value,
    onChange,
    options,
    allLabel,
  }: {
    id: string;
    value: string;
    onChange: (value: string) => void;
    options: string[];
    allLabel: string;
  }) => (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={selectClassName}
      >
        <option value="all">{allLabel}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <ChevronDown
        size={18}
        strokeWidth={2}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
      />
    </div>
  );

  return (
    <main className="w-full overflow-x-clip">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Left filter sidebar */}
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
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Year filter */}
            <div className="mt-7">
              <label
                htmlFor="portfolio-year"
                className="mb-3 block text-sm font-semibold text-slate-700"
              >
                Year
              </label>

              <FilterSelect
                id="portfolio-year"
                value={selectedYear}
                onChange={setSelectedYear}
                options={years}
                allLabel="All years"
              />
            </div>
            <div className="mt-6">
              <label
                htmlFor="portfolio-stack"
                className="mb-3 block text-sm font-semibold text-slate-700"
              >
                Primary Tech Stack
              </label>

              <FilterSelect
                id="portfolio-stack"
                value={selectedStack}
                onChange={setSelectedStack}
                options={primaryStacks}
                allLabel="All technologies"
              />
            </div>

            {/* Company filter */}
            <div className="mt-6">
              <label
                htmlFor="portfolio-company"
                className="mb-3 block text-sm font-semibold text-slate-700"
              >
                Company
              </label>

              <FilterSelect
                id="portfolio-company"
                value={selectedCompany}
                onChange={setSelectedCompany}
                options={companies}
                allLabel="All companies"
              />
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-xs leading-6 text-slate-500">
                Filter projects by employment year, primary technology or
                company.
              </p>
            </div>
          </aside>

          {/* Project results */}
          <section ref={resultsRef} className="min-w-0 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Industrial Portfolio
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Selected professional projects and engineering experience.
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "Project" : "Projects"}
              </span>
            </div>

            {/* Active filter chips */}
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

                {selectedCompany !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedCompany("all")}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200"
                  >
                    {selectedCompany}
                    <X size={13} />
                  </button>
                )}
              </div>
            )}

            {filteredProjects.length > 0 ? (
              <div className="relative">
                <div className="absolute bottom-0 left-1.75 top-2 w-px bg-slate-200 sm:left-2.75" />

                <div className="space-y-12">
                  {filteredProjects.map((project, index) => {
                    const experience = getExperience(project.company);

                    return (
                      <motion.article
                        key={project.name}
                        custom={index}
                        variants={projectVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                          once: false,
                          amount: 0.15,
                        }}
                        className="relative pl-8 sm:pl-10"
                      >
                        <span className="absolute left-0 top-1.5 z-10 h-4 w-4 rounded-full border-[3px] border-blue-600 bg-white sm:left-1" />
                        <div className="mb-4">
                          <span className="text-sm font-semibold text-blue-600">
                            {experience?.period ?? "Period not specified"}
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

                            {/* Technologies */}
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
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
                <FolderCode size={32} className="mx-auto text-slate-400" />

                <h3 className="mt-4 font-semibold text-slate-900">
                  No projects found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your year, technology or company filters.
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
