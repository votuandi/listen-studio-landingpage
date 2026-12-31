"use client";

import { motion } from "framer-motion";

const BARS = [
  { h: 20, color: "#34C774", delay: 0 },
  { h: 38, color: "#6D3FE0", delay: 0.1 },
  { h: 50, color: "#FF8A3D", delay: 0.2 },
  { h: 28, color: "#34C774", delay: 0.3 },
  { h: 56, color: "#6D3FE0", delay: 0.15 },
  { h: 40, color: "#FF8A3D", delay: 0.25 },
  { h: 26, color: "#34C774", delay: 0.35 },
  { h: 46, color: "#6D3FE0", delay: 0.05 },
  { h: 34, color: "#FF8A3D", delay: 0.22 },
  { h: 22, color: "#34C774", delay: 0.12 },
];

export function AudioWave() {
  return (
    <div className="flex items-center gap-1.5 h-14" aria-hidden="true">
      {BARS.map((bar, i) => (
        <motion.span
          key={i}
          className="w-2 rounded-full"
          style={{ backgroundColor: bar.color, height: bar.h }}
          animate={{
            scaleY: [0.55, 1.08, 0.65, 1, 0.55],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: bar.delay,
          }}
        />
      ))}
    </div>
  );
}
