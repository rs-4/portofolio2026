"use client";

import { ReactNode, useEffect, useState } from "react";

interface HighlightedTextProps {
  children: ReactNode;
  className?: string;
}

export default function HighlightedText({
  children,
  className = "",
}: HighlightedTextProps) {
  const [isDark, setIsDark] = useState(false);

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
    <span
      className={`relative inline-block px-1 font-medium ${className}`}
      style={{
        backgroundColor: isDark
          ? "oklch(var(--primary) / 0.2)"
          : "rgb(0, 0, 0)",
        color: isDark ? "oklch(var(--primary))" : "white",
      }}
    >
      {children}
    </span>
  );
}
