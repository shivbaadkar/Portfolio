import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react";
import { profile } from "../data/resume";
import HeroBackground from "./HeroBackground";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16"
    >
      <HeroBackground />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-content mx-auto px-5 sm:px-8 w-full"
      >
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-line2 bg-surface/60 backdrop-blur-sm px-4 py-1.5 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
            Available for opportunities
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-[2.6rem] leading-[1.08] sm:text-6xl md:text-[4.5rem] md:leading-[1.05] font-medium text-ink max-w-4xl text-balance"
        >
          Building Intelligent Software for{" "}
          <span className="bg-gradient-to-r from-gold-soft via-gold to-cyan bg-clip-text text-transparent">
            Real-World Problems.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 text-lg sm:text-xl text-muted max-w-2xl leading-relaxed"
        >
          Software Engineer &amp; AI/ML Developer focused on Python, computer
          vision, deep learning, and practical intelligent applications.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
          <MagneticButton onClick={() => scrollTo("projects")} primary>
            View My Work
          </MagneticButton>
          <a href={profile.resumeFile} download>
            <MagneticButton icon={<Download size={16} strokeWidth={1.75} />}>
              Download Resume
            </MagneticButton>
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-14 flex items-center gap-5 text-muted"
        >
          <SocialLink href={profile.github} label="GitHub" icon={<Github size={19} strokeWidth={1.6} />} />
          <SocialLink href={profile.linkedin} label="LinkedIn" icon={<Linkedin size={19} strokeWidth={1.6} />} />
          <SocialLink href={`mailto:${profile.email}`} label="Email" icon={<Mail size={19} strokeWidth={1.6} />} />
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => scrollTo("about")}
        aria-label="Scroll to About section"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-faint hover:text-gold transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <ArrowDown size={16} strokeWidth={1.5} />
      </motion.button>
    </section>
  );
}

function MagneticButton({ children, onClick, primary = false, icon }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium tracking-wide transition-colors border ${
        primary
          ? "bg-gold text-void border-gold hover:bg-gold-soft hover:border-gold-soft"
          : "bg-transparent text-ink border-line2 hover:border-gold hover:text-gold"
      }`}
    >
      {children}
      {icon}
    </motion.button>
  );
}

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="hover:text-gold transition-colors"
    >
      {icon}
    </a>
  );
}
