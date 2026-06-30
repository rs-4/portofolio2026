"use client";

import { useLocale } from "./LocaleProvider";
import { motion, AnimatePresence } from "framer-motion";

export default function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <motion.button
      onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
      className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white text-sm focus-visible:outline-none"
      aria-label="Toggle language"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={locale}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
          transition={{ duration: 0.2 }}
          className="leading-none"
        >
          {locale === "fr" ? "🇫🇷" : "🇬🇧"}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
