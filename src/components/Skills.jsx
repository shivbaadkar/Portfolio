import { motion } from "framer-motion";
import { skillGroups } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="The Technology Ecosystem"
          description="Tools used end-to-end — from raw data to a deployed, on-device model."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} delay={(i % 3) * 0.08}>
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ group }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative h-full border border-line bg-surface/40 p-6 sm:p-7 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gold/0 group-hover:bg-gold/[0.08] blur-3xl transition-colors duration-500"
      />

      <div className="relative flex items-start justify-between">
        <h3 className="font-display text-lg text-ink">{group.title}</h3>
        <span className="font-mono text-[10px] tracking-[0.2em] text-faint uppercase">
          {String(group.items.length).padStart(2, "0")}
        </span>
      </div>

      <p className="relative mt-2 text-sm text-muted leading-relaxed">
        {group.description}
      </p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <span
            key={item}
            className="font-mono text-xs px-2.5 py-1.5 border border-line2 text-muted group-hover:text-ink group-hover:border-gold/40 transition-colors"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
