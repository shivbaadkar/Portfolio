import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

// Renders the currency-recognition pipeline as a sequence of nodes.
// On desktop the nodes sit on a horizontal connector; on mobile they
// stack vertically. A pulse travels the connector once the section
// scrolls into view, and each node highlights in turn — echoing how
// a single frame actually moves through the real system.
export default function Pipeline({ steps }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(null);

  return (
    <div ref={ref} className="relative">
      {/* connector line */}
      <div className="hidden md:block absolute left-0 right-0 top-[27px] h-px bg-line2">
        <motion.div
          className="h-full bg-gradient-to-r from-gold via-cyan to-gold origin-left"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{ transformOrigin: "left" }}
        />
      </div>
      <div className="md:hidden absolute top-0 bottom-0 left-[15px] w-px bg-line2">
        <motion.div
          className="w-full bg-gradient-to-b from-gold via-cyan to-gold origin-top"
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
      </div>

      <div className="relative flex md:flex-row flex-col gap-8 md:gap-2">
        {steps.map((step, i) => {
          const isActive = activeStep === step.id;
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : 0.3 + i * 0.12,
              }}
              className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-3 md:flex-1 md:text-center"
              onMouseEnter={() => setActiveStep(step.id)}
              onMouseLeave={() => setActiveStep(null)}
              onFocus={() => setActiveStep(step.id)}
              onBlur={() => setActiveStep(null)}
            >
              <motion.button
                type="button"
                aria-label={`${step.label}: ${step.note}`}
                animate={
                  isActive
                    ? { scale: 1.12, borderColor: "#54E0D0" }
                    : { scale: 1, borderColor: "#C9A468" }
                }
                transition={{ duration: 0.25 }}
                className="relative shrink-0 z-10 flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 bg-void font-mono text-[11px] text-gold-soft"
              >
                {String(i + 1).padStart(2, "0")}
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-cyan/20 animate-ping" />
                )}
              </motion.button>

              <div className="md:mt-1">
                <div className="font-display text-sm sm:text-[15px] text-ink">
                  {step.label}
                </div>
                <div className="mt-1 text-xs text-faint max-w-[160px] md:mx-auto leading-relaxed">
                  {step.note}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
