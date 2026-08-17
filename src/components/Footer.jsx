import { profile } from "../data/resume";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="max-w-content mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-faint font-mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, Tailwind CSS &amp; Framer Motion</span>
      </div>
    </footer>
  );
}
