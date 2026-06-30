"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon, GitForkIcon, UserGroupIcon } from "@hugeicons/core-free-icons";

const FOLLOWERS = 1500;

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  const fromRef = useRef(0);

  useEffect(() => {
    if (!target) return;
    const from = fromRef.current;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else fromRef.current = target;
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

function formatStat(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

export default function MyStats() {
  const [stars, setStars] = useState(0);
  const [forks, setForks] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function fetchStats() {
      try {
        const res = await fetch(
          "https://api.github.com/users/rs-4/repos?per_page=100"
        );
        const repos = await res.json();
        if (cancelled) return;
        const totalStars = repos.reduce(
          (acc: number, repo: { stargazers_count?: number }) =>
            acc + (repo.stargazers_count || 0),
          0
        );
        const totalForks = repos.reduce(
          (acc: number, repo: { forks_count?: number }) =>
            acc + (repo.forks_count || 0),
          0
        );
        setStars(totalStars);
        setForks(totalForks);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    }
    fetchStats();
    return () => {
      cancelled = true;
    };
  }, []);

  const starsDisplay = useCountUp(stars);
  const forksDisplay = useCountUp(forks);
  const followersDisplay = useCountUp(FOLLOWERS);

  return (
    <motion.div
      className="grid grid-cols-3 border border-border rounded-md overflow-hidden divide-x divide-border"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Cell icon={StarIcon} label="stars" value={starsDisplay} />
      <Cell icon={GitForkIcon} label="forks" value={forksDisplay} />
      <Cell icon={UserGroupIcon} label="followers" value={formatStat(followersDisplay)} />
    </motion.div>
  );
}

function Cell({
  icon,
  label,
  value,
}: {
  icon: Parameters<typeof HugeiconsIcon>[0]["icon"];
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex flex-col gap-1 px-3 py-2.5">
      <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
        <HugeiconsIcon icon={icon} size={11} />
        {label}
      </span>
      <span className="font-mono text-base font-medium text-strong-foreground tabular-nums">
        {value}
      </span>
    </div>
  );
}
