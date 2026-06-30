"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { MoonIcon, SunriseIcon, LanguageCircleIcon } from "@hugeicons/core-free-icons";
import { useLocale } from "./LocaleProvider";
import { useEffect, useState, useCallback, useRef } from "react";

const sections = [
  { id: "websites", label: "Websites" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

const spring = { type: "spring", stiffness: 350, damping: 30 } as const;

export default function Header() {
  const { locale, setLocale } = useLocale();
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [offsetX, setOffsetX] = useState(0);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setIsDark(isDarkMode);
      if (isDarkMode) document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    const update = () => {
      const collapsedW = 73;
      setOffsetX(window.innerWidth / 2 - collapsedW / 2 - 16);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setExpanded(window.scrollY > 200);
      let current = "";
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    if (newIsDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center pointer-events-none">
      <motion.div
        ref={pillRef}
        className="pointer-events-auto flex items-center overflow-hidden rounded-full
          bg-background/85 backdrop-blur-md
          border border-border
          shadow-[0_1px_0_0_oklch(var(--border-strong))_inset,0_8px_24px_-12px_rgb(0_0_0/0.18)]"
        initial={{ opacity: 0, y: -20, x: offsetX }}
        animate={{ opacity: 1, y: 0, x: expanded ? 0 : offsetX }}
        transition={{
          x: spring,
          opacity: { duration: 0.4, delay: 0.3 },
          y: { duration: 0.4, delay: 0.3 },
        }}
      >
        {/* Nav links */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              className="flex items-center overflow-hidden"
              initial={{ width: 0 }}
              animate={{ width: "auto" }}
              exit={{ width: 0 }}
              transition={spring}
            >
              <nav className="flex items-center pl-1.5">
                {sections.map((section, i) => (
                  <motion.button
                    key={section.id}
                    onClick={() =>
                      section.id === "contact"
                        ? (window.location.href = "mailto:rayanselmi100@gmail.com")
                        : scrollTo(section.id)
                    }
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ ...spring, delay: i * 0.03 }}
                    className={`relative px-2.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-full whitespace-nowrap transition-colors focus-visible:outline-none ${
                      activeSection === section.id
                        ? "text-strong-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {activeSection === section.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-muted-background"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{section.label}</span>
                  </motion.button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hairline separator — only shown when nav is expanded */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 9 }}
              exit={{ opacity: 0, width: 0 }}
              transition={spring}
              className="flex h-5 items-center justify-center overflow-hidden"
            >
              <div className="h-5 w-px bg-border" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggles */}
        <div className="flex items-center flex-shrink-0">
          <button
            onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
            className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none"
            aria-label="Toggle language"
          >
            <HugeiconsIcon icon={LanguageCircleIcon} size={16} />
          </button>
          {mounted ? (
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              <motion.div
                key={isDark ? "moon" : "sun"}
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <HugeiconsIcon icon={isDark ? MoonIcon : SunriseIcon} size={16} />
              </motion.div>
            </button>
          ) : (
            <div className="flex h-9 w-9 items-center justify-center opacity-0">
              <HugeiconsIcon icon={SunriseIcon} size={16} />
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
