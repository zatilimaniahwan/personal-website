import { AboutMe } from "~/AboutMe/AboutMe";
import ExperienceTimeline from "~/Experiences/ExperienceTimeline";
import SectionHeading from "~/components/SectionHeading";
import Education from "~/Education/Education";
import { ArrowDown } from "lucide-react";
import { Skills } from "~/Skills/Skills";
import { Certifications } from "~/Certifications/Certifications";

export function Welcome() {
  return (
    <main className="w-full overflow-x-clip">
      <div className="mx-auto w-full max-w-6xl px-6">
        <section id="home" className="scroll-mt-24">
          <AboutMe />
          <a
            href="#skills"
            className="mt-8 mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            Explore my skills <ArrowDown size={16} />
          </a>
        </section>
        <section
          id="skills"
          className="scroll-mt-16 border-t border-slate-200 pt-12 pb-4 sm:pt-14 sm:pb-6"
        >
          <SectionHeading
            eyebrow="02 / Skills"
            title="Technical Expertise"
            description="Technologies and tools I've used across frontend engineering, backend
          development, cloud platforms and AI exploration."
          />
          <Skills />
          <a
            href="#experience"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            Explore my journey <ArrowDown size={16} />
          </a>
        </section>
        <section
          id="experience"
          className="scroll-mt-16 border-t border-slate-200 pt-12 pb-4 sm:pt-14 sm:pb-6"
        >
          <SectionHeading
            eyebrow="03 / Experience"
            title="My professional journey."
            description="Experience across product engineering, enterprise applications and fintech platforms."
          />
          <ExperienceTimeline />
          <a
            href="#education"
            className="mt-8  inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            Explore my education <ArrowDown size={16} />
          </a>
        </section>
        <section
          id="education"
          className="scroll-mt-16 border-t border-slate-200 pt-12 pb-4 sm:pt-14 sm:pb-6"
        >
          <SectionHeading
            eyebrow="04 / Education"
            title="Learning and growing."
            description="My academic background and research interests."
          />
          <Education />
          <a
            href="#certifications"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            Explore my certifications <ArrowDown size={16} />
          </a>
        </section>
        <section
          id="certifications"
          className="scroll-mt-16 border-t border-slate-200 pt-12 pb-4 sm:pt-14 sm:pb-6"
        >
          <SectionHeading
            eyebrow="05 / Certifications"
            title="Professional Development"
            description="Professional certifications in AI development and deployment."
          />
          <Certifications />
        </section>
      </div>
    </main>
  );
}
