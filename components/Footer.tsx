"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon, MailOpenIcon } from "@hugeicons/core-free-icons";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="mx-auto mt-auto flex w-full max-w-2xl items-center justify-between border-t border-border px-5 py-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
    >
      <motion.a
        target="_blank"
        className="link-primary"
        href="https://hannera.com"
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        Hannera · 2025
      </motion.a>
      <div className="flex items-center gap-4">
        <motion.a
          target="_blank"
          className="link-primary flex items-center"
          href="https://github.com/rs-4"
          whileHover={{ y: -1 }}
          transition={{ type: "spring", stiffness: 400 }}
          aria-label="GitHub"
        >
          <HugeiconsIcon icon={GithubIcon} size={14} />
        </motion.a>
        <motion.a
          className="link-primary flex items-center"
          href="mailto:rayanselmi100@gmail.com"
          whileHover={{ y: -1 }}
          transition={{ type: "spring", stiffness: 400 }}
          aria-label="Email"
        >
          <HugeiconsIcon icon={MailOpenIcon} size={14} />
        </motion.a>
      </div>
    </footer>
  );
}
