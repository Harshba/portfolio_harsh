import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Download, Github, Instagram, Twitter, Facebook, Linkedin } from "lucide-react";
import { personal } from "../lib/data";

const iconMap = { github: Github, instagram: Instagram, twitter: Twitter, facebook: Facebook, linkedin: Linkedin };

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % personal.roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 bg-[#0a0a12]">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-pink-600/20 blur-[120px]" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="order-last lg:order-first"
        >
          <span className="inline-block text-pink-400 font-medium tracking-widest text-sm uppercase mb-4">
            {personal.tagline}
          </span>
          <h1 className="font-[Sora] text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-5">
            Hi, I'm <span className="bg-gradient-to-r from-pink-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">Harsh</span>
          </h1>

          <div className="h-12 mb-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h2
                key={roleIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="text-2xl sm:text-3xl font-semibold text-white/90"
              >
                {personal.roles[roleIndex]}
              </motion.h2>
            </AnimatePresence>
          </div>

          <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-xl mb-9">
            {personal.bio}
          </p>

          <div className="flex items-center gap-2 sm:gap-4 mb-6 sm:mb-10">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex flex-1 sm:flex-none items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-2 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-pink-500/25 hover:shadow-pink-500/50 hover:scale-105 transition-all"
            >
              Hire Me Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-2 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 hover:border-white/30 transition-all"
            >
              Download CV <Download size={16} />
            </a>
          </div>

          <div className="flex items-center gap-3">
            {personal.socials.slice(0, 4).map((s) => {
              const Icon = iconMap[s.icon as keyof typeof iconMap];
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-pink-400/50 hover:bg-pink-500/10 transition-all hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto order-first lg:order-last"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-pink-500/30"
            />
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-pink-500/30 to-violet-600/30 blur-2xl" />
            <div className="absolute inset-6 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
              <img src="/images/hero.png" alt="Harsh Bhargava" className="w-full h-full object-cover object-top" />
            </div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-2 -left-6 sm:-left-10 bg-[#12111c]/90 backdrop-blur border border-white/10 rounded-2xl px-5 py-3 shadow-xl"
            >
              <p className="text-white text-xs sm:text-sm font-medium whitespace-nowrap">Software Developer</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
