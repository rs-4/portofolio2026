"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon, GitForkIcon } from "@hugeicons/core-free-icons";
import HighlightedText from "./HighlightedText";

interface Repo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
}

export default function CodeProjects() {
  const t = useTranslations("projects");
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await fetch(
          "https://api.github.com/users/rs-4/repos?per_page=100&sort=stars&direction=desc"
        );
        const data: Repo[] = await res.json();
        const filtered = data
          .filter((r) => !r.fork && r.stargazers_count >= 4)
          .sort((a, b) => b.stargazers_count - a.stargazers_count);
        setRepos(filtered);
      } catch (err) {
        console.error("Error fetching repos:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchRepos();
  }, []);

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

  const formatName = (name: string) =>
    name.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <motion.section
      className="flex flex-col gap-3"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center gap-3">
        <h2 id="code" className="font-mono text-[10px] uppercase tracking-[0.22em] text-strong-foreground">
          <a href="#code" className="heading-link">
            // {t("title")}
          </a>
        </h2>
        <div className="flex-1 border-t border-dashed border-border" />
      </div>
      <p className="mb-2 text-sm leading-6 text-foreground/90">{renderDescription()}</p>

      {loading ? (
        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground py-4">
          fetching repos...
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {repos.map((repo, index) => (
            <motion.li
              key={repo.id}
              className="group flex items-start gap-3 hover:bg-muted-background/60 transition-colors duration-200 px-2 -mx-2"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
            >
              <span className="font-mono text-[10.5px] text-muted-foreground/70 tabular-nums pt-3.5 hidden md:block">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-1 flex-col py-3 min-w-0">
                <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1">
                  <a
                    className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-200 focus-visible:text-primary focus-visible:outline-none"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={repo.html_url}
                  >
                    {formatName(repo.name)}
                  </a>
                  <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
                    {repo.stargazers_count > 0 && (
                      <span className="flex items-center gap-1">
                        <HugeiconsIcon icon={StarIcon} size={11} />
                        <span className="tabular-nums">{repo.stargazers_count}</span>
                      </span>
                    )}
                    {repo.forks_count > 0 && (
                      <span className="flex items-center gap-1">
                        <HugeiconsIcon icon={GitForkIcon} size={11} />
                        <span className="tabular-nums">{repo.forks_count}</span>
                      </span>
                    )}
                    {repo.language && (
                      <span className="text-muted-foreground/70">{repo.language}</span>
                    )}
                  </div>
                </div>
                {repo.description && (
                  <p className="hidden md:block text-xs text-muted-foreground mt-1 leading-relaxed">
                    {repo.description}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </motion.section>
  );
}
