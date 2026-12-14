import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SkillRing({
  name,
  value,
  delay = 0,
}: {
  name: string;
  value: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const [display, setDisplay] = useState(0);

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (inView ? value / 100 : 0) * circumference;
  const gradientId = `grad-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const duration = 1400;
    const timeout = window.setTimeout(() => {
      const start = performance.now();
      const tick = (t: number) => {
        const progress = Math.min((t - start) / duration, 1);
        setDisplay(Math.round(progress * value));
        if (progress < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay * 1000);

    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [inView, value, delay]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-4">
      <div className="relative w-[160px] h-[160px]">
        <svg width="160" height="160" className="-rotate-90">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <circle cx="80" cy="80" r={radius} stroke="#ffffff14" strokeWidth="10" fill="none" />
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            stroke={`url(#${gradientId})`}
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.4, delay, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-white">{display}%</span>
        </div>
      </div>
      <p className="text-white/70 text-sm font-medium">{name}</p>
    </div>
  );
}
