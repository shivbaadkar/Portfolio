import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Phone, MapPin } from "lucide-react";
import { profile } from "../data/resume";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-36 border-t border-line overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-gold/[0.07] blur-[140px]"
      />

      <div className="relative max-w-content mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <div className="font-mono text-xs tracking-[0.25em] text-gold uppercase mb-5">
            Contact
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-medium text-ink text-balance max-w-3xl mx-auto">
            Let's Build Something Intelligent.
          </h2>
          <p className="mt-6 text-muted text-base sm:text-lg max-w-xl mx-auto">
            Interested in software engineering, AI/ML, or building practical
            technology solutions? Let's connect.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 flex flex-wrap justify-center gap-4">
          <ContactButton
            href={`mailto:${profile.email}`}
            icon={<Mail size={17} strokeWidth={1.75} />}
            label="Email Me"
            primary
          />
          <ContactButton
            href={profile.linkedin}
            icon={<Linkedin size={17} strokeWidth={1.75} />}
            label="LinkedIn"
            external
          />
          <ContactButton
            href={profile.github}
            icon={<Github size={17} strokeWidth={1.75} />}
            label="GitHub"
            external
          />
        </Reveal>

        <Reveal delay={0.25} className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm text-muted font-mono">
          <span className="flex items-center gap-2">
            <Mail size={14} strokeWidth={1.75} className="text-faint" />
            {profile.email}
          </span>
          <span className="flex items-center gap-2">
            <Phone size={14} strokeWidth={1.75} className="text-faint" />
            {profile.phone}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={14} strokeWidth={1.75} className="text-faint" />
            {profile.location}
          </span>
        </Reveal>
      </div>
    </section>
  );
}

function ContactButton({ href, icon, label, primary = false, external = false }) {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium tracking-wide transition-colors border ${
        primary
          ? "bg-gold text-void border-gold hover:bg-gold-soft hover:border-gold-soft"
          : "bg-transparent text-ink border-line2 hover:border-gold hover:text-gold"
      }`}
    >
      {icon}
      {label}
    </motion.a>
  );
}
