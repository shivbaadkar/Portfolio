import { education, workshops, languages } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="Education" title="Academic Background" />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Education timeline */}
          <div className="lg:col-span-2 relative">
            <div className="absolute left-[5px] top-2 bottom-2 w-px bg-line2" />
            <div className="flex flex-col gap-8">
              {education.map((ed, i) => (
                <Reveal key={ed.degree} delay={i * 0.08}>
                  <div className="relative pl-8">
                    <span className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-cyan bg-void" />
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-lg text-ink">{ed.degree}</h3>
                      <span className="font-mono text-xs text-faint">{ed.period}</span>
                    </div>
                    <div className="mt-1 text-sm text-muted">{ed.school}</div>
                    <div className="mt-2 font-mono text-xs text-gold-soft">{ed.result}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Workshops + languages */}
          <div className="flex flex-col gap-8">
            <Reveal delay={0.15}>
              <div>
                <h3 className="font-mono text-xs tracking-[0.2em] text-faint uppercase mb-4">
                  Workshops &amp; Conferences
                </h3>
                <div className="flex flex-col gap-5">
                  {workshops.map((w) => (
                    <div key={w.title} className="border border-line bg-surface/40 p-5">
                      <div className="font-display text-sm text-ink leading-snug">
                        {w.title}
                      </div>
                      <p className="mt-2 text-xs text-muted leading-relaxed">{w.detail}</p>
                      {w.tags && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {w.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[10px] px-2 py-1 border border-line2 text-faint"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div>
                <h3 className="font-mono text-xs tracking-[0.2em] text-faint uppercase mb-4">
                  Languages
                </h3>
                <div className="flex flex-wrap gap-3">
                  {languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-4 py-2 border border-line2 text-sm text-ink bg-surface/40"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
