import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export default function CursorGlow() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarsePointer) return;

    let raf = null;
    let mouseX = 0;
    let mouseY = 0;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `translate(${mouseX - 240}px, ${
            mouseY - 240
          }px)`;
        }
        raf = null;
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 h-[480px] w-[480px] rounded-full opacity-[0.06] blur-[90px] will-change-transform hidden md:block"
      style={{
        background:
          "radial-gradient(circle, #C9A468 0%, #54E0D0 45%, transparent 70%)",
      }}
    />
  );
}
