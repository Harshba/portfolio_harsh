import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp } from "lucide-react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? scrollTop / height : 0);
      setVisible(scrollTop > 400);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 flex items-center justify-center"
          aria-label="Scroll to top"
        >
          <svg width="48" height="48" className="-rotate-90 absolute inset-0">
            <circle cx="24" cy="24" r={radius} stroke="#ffffff1a" strokeWidth="3" fill="none" />
            <circle
              cx="24"
              cy="24"
              r={radius}
              stroke="url(#scroll-grad)"
              strokeWidth="3"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - progress * circumference}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="scroll-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
          </svg>
          <div className="w-9 h-9 rounded-full bg-[#12111c] border border-white/10 flex items-center justify-center text-white">
            <ChevronUp size={18} />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
