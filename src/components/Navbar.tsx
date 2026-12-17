import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { navLinks, personal } from "../lib/data";

export default function Navbar() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  const closeMenu = () => {
    if (mobileMenuRef.current) mobileMenuRef.current.open = false;
    setOpen(false);
  };

  const navigateToSection = (href: string) => {
    mobileMenuRef.current?.querySelector("summary")?.focus({ preventScroll: true });
    closeMenu();
    const section = document.getElementById(href.slice(1));
    if (!section) {
      window.location.hash = href;
      return;
    }

    if (window.location.hash !== href) {
      window.history.pushState(null, "", href);
    }
    window.requestAnimationFrame(() => {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    onScroll();

    const sections = navLinks.filter((l) => !l.external).map((l) => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0a0a12]/80 backdrop-blur-xl border-b border-white/10 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#home" className="font-[Sora] text-xl font-bold tracking-tight text-white">
          <span className="bg-gradient-to-br from-pink-500 to-violet-500 bg-clip-text text-transparent">H</span>arsh
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              className={`relative text-sm font-medium transition-colors ${
                active === link.href && !link.external ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
              {active === link.href && !link.external && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-pink-500 to-violet-500 rounded-full"
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={personal.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 hover:scale-105 transition-all"
          >
            Let's chat <MessageCircle size={16} />
          </a>
          <details
            ref={mobileMenuRef}
            className="lg:hidden"
            onToggle={(event) => setOpen(event.currentTarget.open)}
          >
            <summary
              className="mobile-menu-toggle flex items-center text-white p-3 rounded-lg border border-white/10 bg-white/5 touch-manipulation"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </summary>
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
              className="absolute top-full left-0 right-0 overflow-hidden bg-[#0a0a12]/95 backdrop-blur-xl border-t border-white/10"
            >
              <div className="flex flex-col px-6 py-6 gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      navigateToSection(link.href);
                    }}
                    className="block py-1 text-white/80 hover:text-white text-base font-medium touch-manipulation"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </details>
        </div>
      </div>
    </header>
  );
}
