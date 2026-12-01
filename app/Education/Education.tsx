import { education } from "~/data/portfolio";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {education.map((item) => (
        <article
          key={item.qualification}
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
        </article>
      ))}
    </div>
  );
}
