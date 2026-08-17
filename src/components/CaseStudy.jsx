import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

export default function CaseStudy({ steps }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div>
      <Reveal>
        <div className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase mb-2">
          Case Study
        </div>
        <h3 className="font-display text-2xl sm:text-3xl text-ink">
          From Problem to Deployed Model
        </h3>
      </Reveal>

      <div className="mt-10 border-t border-line">
        {steps.map((step, i) => {
          const isOpen = openIndex === i;
          return (
            <Reveal key={step.index} delay={Math.min(i * 0.03, 0.3)}>
              <div className="border-b border-line">
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-4 sm:gap-8 py-5 sm:py-6 text-left group"
                >
                  <span className="font-mono text-xs sm:text-sm text-faint shrink-0 w-8">
                    {step.index}
                  </span>
                  <span
                    className={`font-display text-lg sm:text-xl flex-1 transition-colors ${
                      isOpen ? "text-gold" : "text-ink group-hover:text-gold-soft"
                    }`}
                  >
                    {step.title}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`shrink-0 ${isOpen ? "text-gold" : "text-faint"}`}
                  >
                    <Plus size={18} strokeWidth={1.75} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 sm:pb-7 pl-12 sm:pl-16 pr-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                        {step.body}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
