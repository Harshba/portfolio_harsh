import { useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { aboutTabs, personal } from "../lib/data";

type TabKey = keyof typeof aboutTabs;
const tabKeys = Object.keys(aboutTabs) as TabKey[];

export default function About() {
  const [tab, setTab] = useState<TabKey>(tabKeys[0]);

  return (
    <section id="about" className="relative pt-28 pb-12 sm:py-28 bg-[#0a0a12]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto"
        >
          <div className="relative w-72 sm:w-96">
            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-gradient-to-br from-pink-500/40 to-violet-600/40 blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/5]">
              <img src="/images/about.jpeg" alt="About Harsh" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#12111c]/95 backdrop-blur border border-white/10 rounded-2xl px-6 py-4 shadow-xl">
              <p className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">2+</p>
              <p className="text-white/60 text-xs">Years Building Software</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-pink-400 font-medium tracking-widest text-sm uppercase">About Me</span>
          <h2 className="font-[Sora] text-3xl sm:text-4xl font-bold text-white mt-3 mb-2">
            Software Developer <span className="text-white/40">|</span> Full Stack Web Developer
          </h2>
          <p className="text-white/60 leading-relaxed mb-8">
            I am a Software Developer passionate about creating modern web applications and software
            solutions. I specialize in frontend and backend development using HTML, CSS, JavaScript,
            React.js, Node.js, Express.js, Python, Java, SQL and MongoDB.
          </p>

          <div className="flex flex-nowrap gap-2 mb-6">
            {tabKeys.map((key) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`px-3 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  tab === key
                    ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg shadow-pink-500/25"
                    : "bg-white/5 text-white/60 border border-white/10 hover:bg-white/10"
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 gap-4 mb-8"
          >
            {aboutTabs[tab].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-white/5 p-4 hover:border-pink-400/30 hover:bg-white/[0.07] transition-all"
              >
                <p className="text-white font-semibold text-sm mb-1">{item.title}</p>
                <span className="text-white/50 text-xs leading-relaxed">{item.desc}</span>
              </div>
            ))}
          </motion.div>

          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-105 transition-all"
          >
            Download CV <Download size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
