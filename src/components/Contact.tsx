import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { contactFormAction, skills } from "../lib/data";
import SkillRing from "./SkillRing";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("loading");
    try {
      const res = await fetch(contactFormAction, { method: "POST", body: formData, mode: "no-cors" });
      // no-cors gives opaque response; treat as success if no network error thrown
      void res;
      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-[#0a0a12] overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-violet-600/10 blur-[140px] -z-0" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-pink-400 font-medium tracking-widest text-sm uppercase">Get In Touch</span>
          <h2 className="font-[Sora] text-3xl sm:text-4xl font-bold text-white mt-3">Contact Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 lg:gap-14">
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                name="First Name"
                placeholder="First Name"
                className="w-full rounded-xl bg-white/5 border border-white/10 px-5 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-pink-400/50 focus:bg-white/[0.07] transition-all"
              />
              <input
                required
                name="Last Name"
                placeholder="Last Name"
                className="w-full rounded-xl bg-white/5 border border-white/10 px-5 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-pink-400/50 focus:bg-white/[0.07] transition-all"
              />
            </div>
            <input
              required
              type="email"
              name="Email"
              placeholder="Email"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-5 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-pink-400/50 focus:bg-white/[0.07] transition-all"
            />
            <input
              required
              name="Subject"
              placeholder="Subject"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-5 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-pink-400/50 focus:bg-white/[0.07] transition-all"
            />
            <textarea
              required
              name="text"
              rows={5}
              placeholder="Your Message"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-5 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-pink-400/50 focus:bg-white/[0.07] transition-all resize-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-105 transition-all disabled:opacity-60 disabled:hover:scale-100"
            >
              {status === "loading" ? (
                <>
                  Sending <Loader2 size={16} className="animate-spin" />
                </>
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>

            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-emerald-400 text-sm pt-2"
              >
                <CheckCircle2 size={16} /> Thanks! Your message has been sent successfully.
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-red-400 text-sm pt-2"
              >
                <AlertCircle size={16} /> Something went wrong. Please try again.
              </motion.p>
            )}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-[Sora] text-2xl font-bold text-white mb-1">My Skills</h3>
            <p className="text-white/50 text-sm mb-10">Let me help you build something great</p>
            <div className="grid grid-cols-2 gap-y-10">
              {skills.map((s, index) => (
                <SkillRing key={s.name} name={s.name} value={s.value} delay={index * 0.12} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
