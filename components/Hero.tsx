"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon, MailOpenIcon, NewTwitterIcon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import HanneraStudioLink from "./HanneraStudioLink";
import MyStats from "./MyStats";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Ho_Chi_Minh",
        })
      );
    };
    update();
    const interval = setInterval(update, 10000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return <span className="tabular-nums opacity-0">00:00</span>;
  return <span className="tabular-nums">{time}</span>;
}

export default function Hero() {
  const [isDark, setIsDark] = useState(false);
  const t = useTranslations("hero");

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="flex flex-col gap-6">
      {/* Blueprint meta strip — coords + status */}
      <motion.div
        className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <span>08°40′S · 115°12′E</span>
        <span className="flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-emerald-500">Available</span>
        </span>
      </motion.div>

      {/* Identity block */}
      <div className="flex items-start gap-4">
        <motion.div
          className="relative h-14 w-14 overflow-hidden rounded-md flex-shrink-0 ring-1 ring-border"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: isDark ? 0 : 1 }}
            transition={{ duration: 0.15, ease: "easeInOut" }}
          >
            <Image src="/image.png" alt="Rayan" fill className="object-cover" />
          </motion.div>
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: isDark ? 1 : 0 }}
            transition={{ duration: 0.15, ease: "easeInOut" }}
          >
            <Image src="/image2.png" alt="Rayan" fill className="object-cover" />
          </motion.div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-1"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <h1 className="text-xl md:text-2xl font-medium tracking-tight text-strong-foreground leading-none">
            {t("title")}
          </h1>
          <span className="text-xs text-muted-foreground leading-tight">
            Front-end Engineer
            <span className="text-border mx-1.5">/</span>
            <HanneraStudioLink />
          </span>
        </motion.div>
      </div>

      {/* Technical key-value rows */}
      <motion.dl
        className="grid grid-cols-[88px_1fr] gap-y-2 text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.12 }}
      >
        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground pt-0.5">
          Location
        </dt>
        <dd className="text-foreground">
          🇻🇳 Hanoi, Vietnam
          <span className="text-border mx-2">·</span>
          <span className="text-muted-foreground">
            <LocalTime /> ICT
          </span>
        </dd>

        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground pt-0.5">
          Shipped
        </dt>
        <dd className="text-foreground">
          20+ projects
          <span className="text-border mx-2">·</span>
          <span className="text-muted-foreground">5+ years</span>
        </dd>

        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground pt-0.5">
          Channels
        </dt>
        <dd className="flex items-center gap-3 text-muted-foreground">
          <a
            href="https://x.com/rsStats_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            aria-label="Twitter"
          >
            <HugeiconsIcon icon={NewTwitterIcon} size={13} />
            <span>twitter</span>
          </a>
          <span className="text-border">/</span>
          <a
            href="https://github.com/rs-4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <HugeiconsIcon icon={GithubIcon} size={13} />
            <span>github</span>
          </a>
          <span className="text-border">/</span>
          <a
            href="mailto:rayanselmi100@gmail.com"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            aria-label="Email"
          >
            <HugeiconsIcon icon={MailOpenIcon} size={13} />
            <span>mail</span>
          </a>
        </dd>
      </motion.dl>

      {/* Bio */}
      <motion.p
        className="text-sm text-muted-foreground leading-relaxed max-w-[60ch] border-t border-border pt-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.16 }}
      >
        {t("bio")}
      </motion.p>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <MyStats />
      </motion.div>
    </section>
  );
}
