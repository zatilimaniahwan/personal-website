import {
  Code2,
  Server,
  Database,
  Cloud,
  FlaskConical,
  Workflow,
  BrainCircuit,
  type LucideIcon,
} from "lucide-react";

import { motion, useReducedMotion } from "motion/react";
import { technicalSkills } from "~/data/portfolio";

type SkillCategory = keyof typeof technicalSkills;

const skillCategories: {
  key: SkillCategory;
  label: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    key: "frontend",
    label: "Frontend Development",
    description: "Building responsive and scalable web applications.",
    icon: Code2,
  },
  {
    key: "backend",
    label: "Backend Development",
    description: "Developing APIs, services and integrations.",
    icon: Server,
  },
  {
    key: "databases",
    label: "Databases & Messaging",
    description: "Managing data storage and messaging technologies.",
    icon: Database,
  },
  {
    key: "cloudAndDevOps",
    label: "Cloud & DevOps",
    description: "Cloud infrastructure and application deployment.",
    icon: Cloud,
  },
  {
    key: "testingAndQuality",
    label: "Testing & Quality",
    description: "Ensuring application reliability and quality.",
    icon: FlaskConical,
  },
  {
    key: "architectureAndTools",
    label: "Architecture & Tools",
    description: "Application architecture and engineering practices.",
    icon: Workflow,
  },
  {
    key: "aiAndDevelopment",
    label: "AI & AI-Assisted Development",
    description: "LLM applications and AI-powered development tools.",
    icon: BrainCircuit,
  },
];

export function Skills() {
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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount: 0.15,
      }}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {skillCategories.map((category) => {
        const Icon = category.icon;
        const skills = technicalSkills[category.key];

        return (
          <motion.article
            key={category.key}
            variants={cardVariants}
            className="rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/40"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Icon size={20} strokeWidth={1.8} />
            </div>

            <h3 className="text-base font-bold text-slate-900">
              {category.label}
            </h3>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              {category.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
