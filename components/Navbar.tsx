"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, X, Phone, Sun, Moon, Languages } from "lucide-react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/components/LanguageProvider";

const links = [
  { href: "#services" },
  { href: "#products" },
  { href: "#why-us" },
  { href: "#areas" },
  { href: "#contact" },
];

function ThemeToggle({ scrolled }: { scrolled: boolean }) {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle theme"
      suppressHydrationWarning
      className={`relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
        scrolled
          ? "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
          : "bg-white/10 text-white hover:bg-white/20"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isDark ? "sun" : "moon"}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );
}

function LanguageToggle({ scrolled }: { scrolled: boolean }) {
  const { language, toggleLanguage, t } = useLanguage();
  const nextLanguage = language === "en" ? "HI" : "EN";

  return (
    <motion.button
      onClick={toggleLanguage}
      whileTap={{ scale: 0.94 }}
      aria-label={t.nav.toggleLabel}
      title={t.nav.languageName}
      className={`h-9 rounded-xl flex items-center gap-1.5 px-3 text-xs font-bold transition-all duration-300 ${
        scrolled
          ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600"
          : "bg-white/10 text-white hover:bg-white/20"
      }`}
    >
      <Languages className="w-4 h-4" />
      <span>{nextLanguage}</span>
    </motion.button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg shadow-sm border-b border-slate-100 dark:border-slate-800"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-all duration-300">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div className="leading-tight">
              <span className={`font-bold text-base block transition-colors duration-300 ${
                scrolled ? "text-slate-800 dark:text-white" : "text-white"
              }`}>
                VEDROCARE
              </span>
              <span className={`text-[10px] tracking-wide transition-colors duration-300 ${
                scrolled ? "text-slate-400 dark:text-slate-500" : "text-blue-200"
              }`}>
                {t.common.brandTagline}
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 relative group ${
                  scrolled
                    ? "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {t.nav.links[index]}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-blue-500 rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Right side controls */}
          <div className="hidden lg:flex items-center gap-2.5">
            <LanguageToggle scrolled={scrolled} />
            <ThemeToggle scrolled={scrolled} />
            <a
              href="tel:+918168943407"
              className="btn-primary flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
            >
              <Phone className="w-4 h-4" />
              {t.common.callNow}
            </a>
          </div>

          {/* Mobile controls */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageToggle scrolled={scrolled} />
            <ThemeToggle scrolled={scrolled} />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className={`p-2 rounded-xl transition-colors ${
                scrolled
                  ? "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 transition-colors"
                >
                  {t.nav.links[index]}
                </a>
              ))}
              <a
                href="tel:+918168943407"
                className="mt-2 flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-3.5 rounded-xl hover:bg-blue-700 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {t.common.callNow}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
