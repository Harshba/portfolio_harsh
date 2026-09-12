import { Github, Instagram, Twitter, Facebook, Linkedin, ArrowUp } from "lucide-react";
import { personal, navLinks } from "../lib/data";

const iconMap = { github: Github, instagram: Instagram, twitter: Twitter, facebook: Facebook, linkedin: Linkedin };

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a12] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">
          <div>
            <a href="#home" className="font-[Sora] text-2xl font-bold text-white">
              <span className="bg-gradient-to-br from-pink-500 to-violet-500 bg-clip-text text-transparent">H</span>arsh
            </a>
            <p className="text-white/50 text-sm mt-4 leading-relaxed max-w-xs">
              Software Developer crafting responsive, scalable web applications with clean, efficient code.
            </p>
          </div>
          <div>
            <p className="text-white font-semibold mb-4">Quick Links</p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noreferrer" : undefined}
                    className="text-white/50 hover:text-pink-400 text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-4">Follow Me</p>
            <div className="flex gap-3">
              {personal.socials.slice(0, 4).map((s) => {
                const Icon = iconMap[s.icon as keyof typeof iconMap];
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-pink-400/50 hover:bg-pink-500/10 transition-all"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm text-center">
            Copyright © 2026 by <span className="text-white/70">Harsh Bhargava</span>. All Rights Reserved.
          </p>
          <a
            href="#home"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 text-white hover:scale-110 transition-transform"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
