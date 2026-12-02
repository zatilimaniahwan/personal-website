import { ArrowUpRight, Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { NavButton } from "~/components/Navbutton";

export default function Footer() {
  const handleBackToTop = () => {
    const replayAnimation = () => {
      window.dispatchEvent(new Event("replay-about-animation"));
    };

    if (window.scrollY <= 0) {
      replayAnimation();
      return;
    }

    const handleScroll = () => {
      if (window.scrollY <= 0) {
        window.removeEventListener("scroll", handleScroll);
        replayAnimation();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const footerCTABtn = (
    <div className="mb-16">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
        Have something in mind?
      </p>

      <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
        Let's build something meaningful.
      </h2>

      <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
        Have a project, an interesting idea, or an opportunity? I'd love to hear
        from you.
      </p>
      <NavButton
        to="mailto:zatilimaniahwan@gmail.com"
        label="Get in touch"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-blue-700"
      >
        <ArrowUpRight size={17} />
      </NavButton>
    </div>
  );
  const footerContent = (
    <div className="grid grid-cols-1 gap-10 border-t border-slate-200 py-10 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <h3 className="text-xl font-bold text-slate-900">
          Zatil Imani<span className="text-blue-600">.</span>
        </h3>
        <p className="mt-3 max-w-xs text-sm leading-6 text-slate-500">
          Senior Full Stack Software Engineer passionate about building
          thoughtful digital experiences.
        </p>
      </div>
      <div>
        <h4 className="font-semibold text-slate-900">Interests</h4>

        <ul className="mt-4 space-y-3 text-sm text-slate-500">
          <li>Product Engineering</li>
          <li>Artificial Intelligence</li>
          <li>Research & Development</li>
          <li>Technology Experiments</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-slate-900">Connect</h4>

        <div className="mt-4 flex gap-3">
          <a
            href="https://github.com/zatilimaniahwan"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:border-blue-600 hover:text-blue-600"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/zatilimaniahwan"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:border-blue-600 hover:text-blue-600"
          >
            <FaLinkedin size={19} />
          </a>

          <a
            href="mailto:zatilimaniahwan@gmail.com"
            aria-label="Email"
            className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:border-blue-600 hover:text-blue-600"
          >
            <Mail size={19} />
          </a>
        </div>
      </div>
    </div>
  );
  const bottomBar = (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
      <p className="text-xs text-slate-500">
        © {new Date().getFullYear()} Zatil Imani. All rights reserved.
      </p>

      <button
        type="button"
        onClick={handleBackToTop}
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 transition hover:text-blue-600 cursor-pointer"
      >
        Back to top
        <ArrowUp size={15} />
      </button>
    </div>
  );
  return (
    <footer className="mt-20 bg-[#F1F5FB]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {footerCTABtn}
        {footerContent}
        {bottomBar}
      </div>
    </footer>
  );
}
