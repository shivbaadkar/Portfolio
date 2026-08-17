import { profile, metrics } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Counter from "./Counter";

const flow = ["Data", "Preprocessing", "Training", "Optimization", "Deployment", "Real-Time Inference"];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="About"
          title="Engineering With Purpose"
          description={profile.objective}
        />

        <Reveal delay={0.1} className="mt-12">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-3 font-mono text-xs sm:text-sm">
            {flow.map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                <span className="px-3 py-1.5 border border-line2 text-muted hover:text-gold hover:border-gold/60 transition-colors">
                  {step}
                </span>
                {i < flow.length - 1 && (
                  <span className="text-faint" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-faint max-w-2xl">
            Hands-on experience taking a deep learning application through
            every stage of this pipeline — not just training a model, but
            shipping one that runs.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-px bg-line">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={0.15 + i * 0.1}>
              <div className="bg-void h-full p-8 sm:p-10 group hover:bg-surface/60 transition-colors">
                <div className="font-display text-4xl sm:text-5xl font-medium text-ink">
                  <Counter value={m.value} />
                </div>
                <div className="mt-3 font-mono text-xs tracking-[0.15em] text-muted uppercase">
                  {m.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
