import { motion, useReducedMotion } from "motion/react";
import { profile } from "~/data/portfolio";
import { ArrowUpRight } from "lucide-react";
import { NavButton } from "~/components/Navbutton";
import profileImage from "~/images/profile.avif";

export function AboutMe() {
  const reduceMotion = useReducedMotion();

  const transition = {
    duration: reduceMotion ? 0 : 0.9,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  const leftVariants = {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : -60,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition,
    },
  };

  const rightVariants = {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : 60,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition,
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount: 0.2,
      }}
      className="grid min-w-0 grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_340px]"
    >
      <motion.div
        variants={rightVariants}
        className="relative order-1 mx-auto w-full max-w-[220px] md:order-2 md:max-w-none"
      >
        <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl" />

        <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
          <img
            src={profileImage}
            alt={`${profile.name} portrait`}
            className="h-full w-full object-cover"
            fetchPriority="high"
            width={680}
            height={850}
          />
        </div>

        <div className="absolute -bottom-5 -left-5 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg shadow-slate-200/50">
          <p className="text-xs text-slate-500">Interested in</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            Product · Technology · AI
          </p>
        </div>
      </motion.div>

      <motion.div
        variants={leftVariants}
        className="order-2 min-w-0 md:order-1"
      >
        <p className="mb-5 mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          Hello, I'm
        </p>

        <h1 className="break-words text-4xl font-bold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          {profile.name}
          <span className="mt-3 block text-xl font-medium tracking-normal text-slate-500 sm:text-2xl">
            ({profile.nickname})
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-justify text-base leading-8 text-slate-600">
          <b>{profile.title}</b>
          {profile.subtitle} I enjoy solving complex problems, exploring
          emerging technologies and turning ideas into practical products.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <NavButton
            to="/portfolio"
            label="Industrial Portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            <ArrowUpRight size={17} />
          </NavButton>

          <NavButton
            to="/personal-and-research"
            label="Personal Projects & Research"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-600"
          >
            <ArrowUpRight size={17} />
          </NavButton>
        </div>
      </motion.div>
    </motion.div>
  );
}
