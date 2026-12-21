"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Fixed ambient backdrop: drifting light orbs, a faint grid and film grain. */
export function AnimatedBackground() {
  const reduce = useReducedMotion();
  const drift = (x: number[], y: number[], duration: number) =>
    reduce ? {} : { animate: { x, y }, transition: { duration, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const } };

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--bg-2),var(--bg)_60%)]" />
      <motion.div
        className="absolute -left-[10%] -top-[15%] h-[55vmax] w-[55vmax] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--orb-1), transparent 65%)" }}
        {...drift([0, 80, -40], [0, 60, 20], 26)}
      />
      <motion.div
        className="absolute -right-[15%] top-[20%] h-[50vmax] w-[50vmax] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--orb-2), transparent 65%)" }}
        {...drift([0, -70, 30], [0, -40, 50], 30)}
      />
      <motion.div
        className="absolute bottom-[-20%] left-[25%] h-[45vmax] w-[45vmax] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--orb-3), transparent 65%)" }}
        {...drift([0, 50, -60], [0, -50, 0], 34)}
      />
      <div className="bg-grid absolute inset-0" />
      <div className="noise absolute inset-0" />
    </div>
  );
}
