"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { LaptopIcon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import HighlightedText from "./HighlightedText";

interface Experience {
  id: string;
  url: string;
  period: { start: string; end: string };
  image?: string;
  icon?: boolean;
  invertOnDark?: boolean;
}

const experiences: Experience[] = [
  {
    id: "stamply",
    url: "https://www.stamplyapp.com",
    period: { start: "2026", end: "current" },
    image: "/images/stamply.png",
    invertOnDark: true,
  },
  {
    id: "dealseek",
    url: "https://dealseek.com",
    period: { start: "2026", end: "2026" },
    image: "/images/dealseek.webp",
  },
  {
    id: "expobase",
    url: "https://expobase.dev",
    period: { start: "2025", end: "current" },
    image: "/images/expobase.png",
  },
  {
    id: "freelancing",
    url: "#",
    period: { start: "2024", end: "current" },
    icon: true,
  },
  {
    id: "supastats",
    url: "https://apps.apple.com/us/app/supastats-track-supabase/id6751713085",
    period: { start: "2025", end: "current" },
    image: "/images/supastats.png",
  },
  {
    id: "isg",
    url: "https://www.isg.fr",
    period: { start: "2025", end: "2025" },
    image: "/images/isg.png",
  },
  {
    id: "hannera",
    url: "https://hannera.com",
    period: { start: "2023", end: "current" },
    image: "/images/hannera.png",
  },
  {
    id: "cegid",
    url: "https://www.cegid.com",
    period: { start: "2023", end: "2025" },
    image: "/images/cegid.png",
  },
];

export default function Experience() {
  const t = useTranslations("experience");

  const renderDescription = () => {
    const description = t.raw("description") as string;
    const parts = description.split(/(<highlight>|<\/highlight>)/g);

    let isHighlight = false;
    const result = [];

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part === "<highlight>") {
        isHighlight = true;
      } else if (part === "</highlight>") {
        isHighlight = false;
      } else if (part) {
        if (isHighlight) {
          result.push(<HighlightedText key={i}>{part}</HighlightedText>);
        } else {
          result.push(part);
        }
      }
    }
    return result;
  };

  const current = experiences.filter((e) => e.period.end === "current");
  const past = experiences.filter((e) => e.period.end !== "current");

  const renderRow = (exp: Experience, index: number) => (
    <motion.a
      key={exp.id}
      href={exp.url}
      target={exp.url.startsWith("http") ? "_blank" : undefined}
      rel={exp.url.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 py-2.5 px-2 -mx-2 rounded-md hover:bg-muted-background/60 transition-colors duration-200"
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-md overflow-hidden bg-muted-background ring-1 ring-border flex-shrink-0">
        {exp.image ? (
          <Image
            src={exp.image}
            alt={t(`companies.${exp.id}.name`)}
            width={32}
            height={32}
            className={`object-contain transition-all duration-300 ${
              exp.invertOnDark
                ? "dark:invert"
                : "grayscale group-hover:grayscale-0"
            }`}
          />
        ) : (
          <span className="text-muted-foreground group-hover:text-primary transition-colors duration-300">
            <HugeiconsIcon icon={LaptopIcon} size={16} />
          </span>
        )}
      </span>

      <div className="flex items-baseline gap-2 min-w-0">
        <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-200 truncate">
          {t(`companies.${exp.id}.name`)}
        </span>
        <span className="hidden sm:inline text-xs text-muted-foreground truncate">
          {t(`companies.${exp.id}.role`)}
        </span>
      </div>

      <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground tabular-nums flex-shrink-0">
        {exp.period.start}
        {exp.period.end !== exp.period.start && (
          <> - {exp.period.end === "current" ? t("current") : exp.period.end}</>
        )}
      </span>
    </motion.a>
  );

  return (
    <motion.section
      className="flex flex-col gap-3"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center gap-3">
        <h2 id="experience" className="font-mono text-[10px] uppercase tracking-[0.22em] text-strong-foreground">
          <a href="#experience" className="heading-link">
            // {t("title")}
          </a>
        </h2>
        <div className="flex-1 border-t border-dashed border-border" />
      </div>
      <p className="text-sm leading-6 text-foreground/90">{renderDescription()}</p>

      <div className="flex flex-col mt-2">
        <div className="flex items-center gap-2 mb-1 px-2 -mx-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
            Current
          </span>
          <span className="flex-1 border-t border-border" />
        </div>
        {current.map((exp, i) => renderRow(exp, i))}
      </div>

      {past.length > 0 && (
        <div className="flex flex-col mt-3">
          <div className="flex items-center gap-2 mb-1 px-2 -mx-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Past
            </span>
            <span className="flex-1 border-t border-border" />
          </div>
          {past.map((exp, i) => renderRow(exp, current.length + i))}
        </div>
      )}
    </motion.section>
  );
}
