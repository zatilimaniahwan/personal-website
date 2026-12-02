import { Award, BadgeCheck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { certifications } from "~/data/portfolio";

export function Certifications() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.15,
      },
    },
  };

  const cardVariants = {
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
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount: 0.1,
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      {certifications.map((certification) => (
        <motion.article
          key={certification.name}
          variants={cardVariants}
          className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Award size={24} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <BadgeCheck size={16} className="shrink-0 text-blue-600" />
              <span className="text-xs font-medium text-slate-500">
                {certification.issuer}
              </span>
            </div>

            <h3 className="mt-2 text-base font-semibold leading-6 text-slate-900">
              {certification.name}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Issued {certification.year}
            </p>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
