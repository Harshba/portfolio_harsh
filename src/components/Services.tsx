import { motion } from "framer-motion";
import { Layers, Code, Monitor, Sparkles, ArrowUpRight, Phone } from "lucide-react";
import { services, personal } from "../lib/data";

const iconMap = { layers: Layers, code: Code, monitor: Monitor, sparkles: Sparkles };

export default function Services() {
  return (
    <section id="services" className="relative pt-12 pb-28 sm:py-28 bg-[#0a0a12] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-pink-400 font-medium tracking-widest text-sm uppercase">What I Do</span>
          <h2 className="font-[Sora] text-3xl sm:text-4xl font-bold text-white mt-3">My Services</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-7 hover:bg-white/[0.06] hover:border-pink-400/30 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500/20 to-violet-600/20 flex items-center justify-center mb-6 group-hover:from-pink-500 group-hover:to-violet-600 transition-all">
                  <Icon className="text-pink-400 group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-3">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{s.desc}</p>
                <a
                  href={s.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-pink-400 hover:text-pink-300"
                >
                  Notes Here <ArrowUpRight size={14} />
                </a>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-pink-600/20 via-fuchsia-600/10 to-violet-700/20 p-10 sm:p-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8"
        >
          <div>
            <span className="text-pink-300 text-sm font-medium uppercase tracking-widest">Get In Touch</span>
            <h3 className="font-[Sora] text-2xl sm:text-3xl font-bold text-white mt-2">Have a Project On Your Mind?</h3>
          </div>
          <a
            href={personal.phone}
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#0a0a12] px-7 py-3.5 text-sm font-semibold hover:scale-105 transition-all shrink-0"
          >
            Contact Me <Phone size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
