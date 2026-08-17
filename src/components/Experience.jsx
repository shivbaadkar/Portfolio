import { experience } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="Experience" title="Where I've Worked" />

        <div className="mt-14 relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line2" />
          <div className="flex flex-col gap-10">
            {experience.map((job, i) => (
              <Reveal key={job.org} delay={i * 0.1}>
                <div className="relative pl-10">
                  <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-gold bg-void" />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-xl text-ink">{job.role}</h3>
                    <span className="font-mono text-xs text-faint">{job.period}</span>
                  </div>
                  <div className="mt-1 text-sm text-gold-soft">{job.org}</div>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                        <span className="mt-2 h-1 w-1 rounded-full bg-cyan shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
