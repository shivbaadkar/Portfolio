import { motion, useReducedMotion } from "framer-motion";

const particles = Array.from({ length: 14 }).map((_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: 2 + (i % 3),
  delay: (i % 7) * 0.6,
  duration: 6 + (i % 5),
  color: i % 3 === 0 ? "#54E0D0" : "#C9A468",
}));

export default function HeroBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* animated grid */}
      <div
        className={`absolute inset-0 bg-grid opacity-70 ${
          reduceMotion ? "" : "animate-grid-drift"
        }`}
      />

      {/* radial vignette so grid fades toward edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 35%, transparent 0%, #0A0A0C 78%)",
        }}
      />

      {/* ambient gradient blobs */}
      <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[140px]" />
      <div className="absolute top-10 right-0 h-[420px] w-[420px] rounded-full bg-cyan/10 blur-[140px]" />

      {/* faint neural / circuit line art */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.16]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {[
          "M60,620 C260,560 340,480 520,470 C700,460 760,340 940,300",
          "M100,180 C260,240 380,260 520,220 C700,170 820,220 1000,140",
          "M0,420 C180,400 300,420 420,380 C600,320 760,420 900,400",
        ].map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke={i === 1 ? "#54E0D0" : "#C9A468"}
            strokeWidth="1.4"
            strokeDasharray="4 10"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.2, delay: 0.3 + i * 0.25, ease: "easeOut" }}
          />
        ))}
        {[
          [520, 470],
          [940, 300],
          [520, 220],
          [420, 380],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4" fill="#E4C88C" />
        ))}
      </svg>

      {/* floating particles */}
      {!reduceMotion &&
        particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              background: p.color,
              opacity: 0.35,
            }}
            animate={{ y: [0, -22, 0], opacity: [0.15, 0.5, 0.15] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
    </div>
  );
}
