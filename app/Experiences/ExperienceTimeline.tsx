import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { experiences } from "~/data/portfolio";

export default function ExperienceTimeline() {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 30,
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

  const toggleExperience = (company: string) => {
    setExpandedItems((current) =>
      current.includes(company)
        ? current.filter((item) => item !== company)
        : [...current, company],
    );
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount: 0.1,
      }}
      className="relative ml-2 border-l border-slate-200"
    >
      {experiences.map((item) => {
        const isExpanded = expandedItems.includes(item.id);

        return (
          <motion.article
            key={item.company}
            variants={itemVariants}
            className="relative pl-8 last:pb-0"
          >
            <span className="absolute -left-1.75 top-1 h-3.5 w-3.5 rounded-full border-[3px] border-blue-600 bg-white" />

            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {item.company}
                </h3>

                <p className="mt-1 font-medium text-blue-600">{item.role}</p>
              </div>

              <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {item.period}
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-justify text-slate-600">
              {item.description}
            </p>

            {(item.highlights.length > 0 || item.technologies.length > 0) && (
              <button
                type="button"
                onClick={() => toggleExperience(item.id)}
                aria-expanded={isExpanded}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
              >
                {isExpanded ? "Show less" : "Show more"}

                {isExpanded ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>
            )}

            {isExpanded && (
              <div className="mt-5 space-y-5 border-l-2 border-blue-100 pl-4">
                {item.highlights.length > 0 && (
                  <div>
                    <h4 className="mb-3 text-sm font-semibold text-slate-900">
                      Key Contributions
                    </h4>

                    <ul className="space-y-3">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-sm leading-6 text-slate-600"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.technologies.length > 0 && (
                  <div>
                    <h4 className="mb-3 text-sm font-semibold text-slate-900">
                      Technologies
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.article>
        );
      })}
    </motion.div>
  );
}
