"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, RocketIcon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import HighlightedText from "./HighlightedText";

type IconType = Parameters<typeof HugeiconsIcon>[0]["icon"];

interface Tier {
  id: "project" | "retainer";
  icon: IconType;
  variant: "primary" | "secondary";
}

const tiers: Tier[] = [
  { id: "project", icon: RocketIcon, variant: "primary" },
  { id: "retainer", icon: Clock01Icon, variant: "secondary" },
];

export default function Services() {
  const t = useTranslations("services");

  const renderDescription = () => {
    const description = t.raw("description") as string;
    const parts = description.split(/(<highlight>|<\/highlight>)/g);
    let isHighlight = false;
    const result = [];
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part === "<highlight>") isHighlight = true;
      else if (part === "</highlight>") isHighlight = false;
      else if (part) {
        if (isHighlight) result.push(<HighlightedText key={i}>{part}</HighlightedText>);
        else result.push(part);
      }
    }
    return result;
  };

  return (
    <motion.section
      className="flex flex-col gap-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center gap-3">
        <h2
          id="services"
          className="font-mono text-[10px] uppercase tracking-[0.22em] text-strong-foreground"
        >
          <a href="#services" className="heading-link">
            // {t("title")}
          </a>
        </h2>
        <div className="flex-1 border-t border-dashed border-border" />
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-500">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          {t("stat")}
        </span>
      </div>

      <p className="text-sm leading-6 text-foreground/90">{renderDescription()}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
        {tiers.map((tier, i) => {
          const hasUnit = tier.id === "retainer";
          return (
            <motion.div
              key={tier.id}
              className="group relative flex flex-col gap-4 rounded-lg border border-border bg-muted-background/40 p-5 hover:border-border-strong transition-colors"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              {/* Tier label */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  [{t(`tiers.${tier.id}.label`)}]
                </span>
                <span className="text-muted-foreground/50 group-hover:text-primary transition-colors">
                  <HugeiconsIcon icon={tier.icon} size={14} />
                </span>
              </div>

              {/* Name + description */}
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-medium text-strong-foreground">
                  {t(`tiers.${tier.id}.name`)}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t(`tiers.${tier.id}.description`)}
                </p>
              </div>

              {/* Price */}
              <div className="flex flex-col gap-1 mt-auto pt-3 border-t border-dashed border-border">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t("priceFrom")}
                </span>
                <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span
                    className={`font-mono text-2xl font-medium tabular-nums leading-none ${
                      tier.variant === "primary" ? "text-primary" : "text-strong-foreground"
                    }`}
                  >
                    {t(`tiers.${tier.id}.price`)}
                  </span>
                  {hasUnit && (
                    <span className="text-xs text-muted-foreground">
                      {t(`tiers.${tier.id}.priceUnit`)}
                    </span>
                  )}
                </div>
              </div>

              {/* Meta line */}
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                · {t(`tiers.${tier.id}.meta`)}
              </span>

              {/* CTA */}
              <a
                href="mailto:rayanselmi100@gmail.com"
                className={`inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-xs font-medium transition-all
                  ${
                    tier.variant === "primary"
                      ? "bg-strong-foreground text-background hover:bg-primary"
                      : "border border-border text-foreground hover:border-border-strong hover:text-primary"
                  }`}
              >
                {t(`tiers.${tier.id}.cta`)}
                <HugeiconsIcon icon={ArrowRight02Icon} size={12} />
              </a>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
