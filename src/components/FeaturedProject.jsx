import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { featuredProject } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Pipeline from "./Pipeline";
import CaseStudy from "./CaseStudy";

export default function FeaturedProject() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Featured Project"
          title={featuredProject.title}
          description={featuredProject.subtitle}
        />

        <Reveal delay={0.1} className="mt-6">
          <p className="text-muted max-w-3xl leading-relaxed">
            {featuredProject.summary}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {featuredProject.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2.5 py-1.5 border border-line2 text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Architecture pipeline — signature element */}
        <Reveal delay={0.15} className="mt-16 sm:mt-20">
          <div className="border border-line bg-surface/30 p-6 sm:p-10">
            <div className="font-mono text-[11px] tracking-[0.2em] text-faint uppercase mb-8">
              System Architecture — one frame, start to finish
            </div>
            <Pipeline steps={featuredProject.pipeline} />
          </div>
        </Reveal>

        {/* Highlights */}
        <Reveal delay={0.1} className="mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {featuredProject.highlights.map((h) => (
              <div key={h} className="flex items-start gap-3 text-sm text-muted">
                <Check size={15} strokeWidth={2} className="mt-[3px] text-cyan shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Engineering discipline cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredProject.cards.map((card, i) => (
            <Reveal key={card.title} delay={(i % 3) * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                className="h-full border border-line bg-surface/40 p-6"
              >
                <h4 className="font-display text-base text-ink">{card.title}</h4>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {card.body}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Case study */}
        <div className="mt-24 sm:mt-28">
          <CaseStudy steps={featuredProject.caseStudy} />
        </div>
      </div>
    </section>
  );
}
