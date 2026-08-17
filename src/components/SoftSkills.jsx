import { motion, useReducedMotion } from "framer-motion";
import { softSkills } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const RADIUS = 168;

export default function SoftSkills() {
  const reduceMotion = useReducedMotion();
  const n = softSkills.length;

  return (
    <section id="working-style" className="relative py-24 sm:py-32 border-t border-line overflow-hidden">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Working Style"
          title="How I Operate"
          align="center"
        />

        <Reveal delay={0.15} className="mt-16 flex justify-center">
          <div className="relative h-[380px] w-[380px] sm:h-[440px] sm:w-[440px] max-w-full">
            {/* orbit ring */}
            <div
              className={`absolute inset-0 rounded-full border border-dashed border-line2 ${
                reduceMotion ? "" : "animate-[spin_60s_linear_infinite]"
              }`}
            />
            <div className="absolute inset-6 rounded-full border border-line/70" />

            {/* connecting lines */}
            <svg className="absolute inset-0 h-full w-full" viewBox="-220 -220 440 440">
              {softSkills.map((_, i) => {
                const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
                const x = Math.cos(angle) * RADIUS;
                const y = Math.sin(angle) * RADIUS;
                return (
                  <line
                    key={i}
                    x1="0"
                    y1="0"
                    x2={x}
                    y2={y}
                    stroke="#26262B"
                    strokeWidth="1"
                  />
                );
              })}
            </svg>

            {/* center node */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-surface border border-gold/40 text-center px-2">
              <span className="font-display text-xs sm:text-sm text-gold-soft leading-tight">
                Core
                <br />
                Strengths
              </span>
            </div>

            {/* skill nodes */}
            {softSkills.map((skill, i) => {
              const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
              const x = Math.cos(angle) * RADIUS;
              const y = Math.sin(angle) * RADIUS;
              return (
                // Positioning lives on a plain element: Framer Motion owns the
                // `transform` of the motion.div it animates (for scale), so a
                // manual translate() on that same element would get clobbered.
                <div
                  key={skill}
                  className="absolute left-1/2 top-1/2 flex items-center justify-center"
                  style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: 0.1 * i, ease: "easeOut" }}
                    whileHover={{ scale: 1.08 }}
                  >
                    <div className="group flex h-[84px] w-[84px] sm:h-24 sm:w-24 items-center justify-center rounded-full bg-void border border-line2 hover:border-cyan/60 transition-colors text-center px-2 cursor-default">
                      <span className="font-mono text-[10px] sm:text-[11px] leading-tight text-muted group-hover:text-ink transition-colors">
                        {skill}
                      </span>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
