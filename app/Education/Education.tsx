import { GraduationCap } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { education } from "~/data/portfolio";

export default function Education() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : -35,
    },
    visible: {
      opacity: 1,
      x: 0,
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
      className="grid gap-5 md:grid-cols-2"
    >
      {education.map((item) => (
        <motion.article
          key={item.qualification}
          variants={cardVariants}
          className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200"
        >
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <GraduationCap size={23} />
          </div>

          <h3 className="text-lg font-bold text-slate-900">
            {item.qualification}
          </h3>

          <p className="mt-2 font-medium text-blue-600">{item.institution}</p>

          <p className="mt-1 text-xs text-slate-400">{item.period}</p>

          <p className="mt-4 text-sm leading-6 text-justify text-slate-600">
            {item.description}
          </p>
        </motion.article>
      ))}
    </motion.div>
  );
}
