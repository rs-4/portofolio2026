"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { KitchenUtensilsIcon, SquareArrowUpRightIcon } from "@hugeicons/core-free-icons";
import Image from "next/image";

interface Website {
  id: string;
  url: string;
  image?: string;
  icon?: boolean;
  tag: string;
}

const websites: Website[] = [
  {
    id: "tanplate",
    url: "https://tanplate.com",
    image: "/tanplate.png",
    tag: "SaaS",
  },
  {
    id: "expobase",
    url: "https://expobase.dev",
    image: "/images/expobase.png",
    tag: "Boilerplate",
  },
  {
    id: "hannera",
    url: "https://hannera.com",
    image: "/images/hannera.png",
    tag: "Agency",
  },
  {
    id: "yoummy",
    url: "https://yoummy.fr",
    icon: true,
    tag: "App",
  },
];

export default function Websites() {
  const t = useTranslations("websites");

  return (
    <motion.section
      className="flex flex-col gap-3"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center gap-3">
        <h2 id="websites" className="font-mono text-[10px] uppercase tracking-[0.22em] text-strong-foreground">
          <a href="#websites" className="heading-link">
            // {t("title")}
          </a>
        </h2>
        <div className="flex-1 border-t border-dashed border-border" />
      </div>

      <div className="flex flex-col mt-2 divide-y divide-border">
        {websites.map((website, index) => (
          <motion.a
            key={website.id}
            href={website.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3 px-2 -mx-2 hover:bg-muted-background/60 transition-colors duration-200"
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md overflow-hidden bg-muted-background ring-1 ring-border flex-shrink-0">
              {website.image ? (
                <Image
                  src={website.image}
                  alt={t(`sites.${website.id}.name`)}
                  width={32}
                  height={32}
                  className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              ) : (
                <span className="text-muted-foreground group-hover:text-primary transition-colors duration-300">
                  <HugeiconsIcon icon={KitchenUtensilsIcon} size={16} />
                </span>
              )}
            </span>

            <div className="flex flex-col min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                  {t(`sites.${website.id}.name`)}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  [{website.tag}]
                </span>
              </div>
              <span className="text-xs text-muted-foreground truncate hidden sm:block leading-relaxed">
                {t(`sites.${website.id}.description`)}
              </span>
            </div>

            <span className="text-muted-foreground/50 group-hover:text-primary flex-shrink-0 transition-colors duration-200">
              <HugeiconsIcon icon={SquareArrowUpRightIcon} size={14} />
            </span>
          </motion.a>
        ))}
      </div>
    </motion.section>
  );
}
