"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ReactIcon,
  TailwindcssIcon,
  FigmaIcon,
  FramerIcon,
  GitBranchIcon,
  VisualStudioCodeIcon,
  JavaScriptIcon,
} from "@hugeicons/core-free-icons";

const stack = [
  {
    id: "nextjs",
    label: "Next.js",
    url: "https://nextjs.org",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.6017 2.1463-8.624 4.9728C1.1004 6.6981.3802 8.5333.1082 10.4781c-.0962.6789-.108.8804-.108 1.5219s.012.843.108 1.5219c.652 4.506 3.8591 8.2919 8.2087 9.6945.7789.2511 1.6.4224 2.5337.5255.3636.04 1.9354.04 2.299 0 1.6117-.1783 2.9772-.577 4.3237-1.2643.2065-.1056.2464-.1337.2183-.1573-.0188-.0139-.8987-1.1938-1.9543-2.62l-1.919-2.592-2.4047-3.5583c-1.3231-1.9564-2.4117-3.556-2.4211-3.556-.0094-.0026-.0187 1.5787-.0235 3.509-.0067 3.3802-.0093 3.5162-.0516 3.596-.061.115-.108.1618-.2064.2134-.075.0374-.1408.0445-.495.0445h-.406l-.1078-.068a.4383.4383 0 0 1-.1572-.1712l-.0493-.1056.0053-4.703.0067-4.7054.0726-.0915c.0376-.0493.1174-.1125.1736-.143.0962-.047.1338-.0517.5396-.0517.4787 0 .5584.0187.6827.1547.0353.0377 1.3373 1.9987 2.895 4.3608a10760.433 10760.433 0 0 0 4.7344 7.1706l1.9002 2.8782.096-.0633c.8518-.5536 1.7525-1.3418 2.4657-2.1627 1.5179-1.7429 2.4963-3.868 2.8247-6.134.0961-.6789.1078-.8804.1078-1.5219s-.012-.843-.1078-1.5219c-.6522-4.506-3.8592-8.2919-8.2087-9.6945-.7672-.2487-1.5836-.42-2.4985-.5232-.169-.0176-1.6337-.0366-1.9276-.024zm4.0685 7.217c.3473 0 .4082.0053.487.047.1163.0611.2105.1683.2433.281.0188.0611.0234 1.3047.0186 4.6581l-.0067 4.5781-.8074-1.2382-.8095-1.2382v-3.3262c0-2.1502.0093-3.3613.0234-3.4174.0376-.1325.1199-.2364.2334-.2978.0961-.0494.1313-.0541.4715-.0541z" />
      </svg>
    ),
  },
  { id: "react", label: "React", url: "https://react.dev", hugeicon: ReactIcon },
  {
    id: "expo",
    label: "Expo",
    url: "https://expo.dev",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M0 20.084c.043.53.23 1.063.718 1.778.58.849 1.576 1.315 2.303.567.49-.505 5.794-9.776 8.35-13.29a.811.811 0 0 1 1.32 0c2.556 3.514 7.86 12.785 8.35 13.29.727.748 1.722.282 2.303-.567.488-.715.675-1.248.718-1.778.046-.56-.063-.95-.276-1.434C23.078 16.673 15.21 2.854 14.918 2.49c-.46-.575-.918-.79-1.7-.79h-2.436c-.782 0-1.24.215-1.7.79C8.79 2.854.922 16.673.276 18.65.063 19.134-.046 19.524 0 20.084Z" />
      </svg>
    ),
  },
  {
    id: "typescript",
    label: "TypeScript",
    url: "https://www.typescriptlang.org",
    hugeicon: JavaScriptIcon,
  },
  {
    id: "express",
    label: "Express",
    url: "https://expressjs.com",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z" />
      </svg>
    ),
  },
  { id: "tailwind", label: "Tailwind CSS", url: "https://tailwindcss.com", hugeicon: TailwindcssIcon },
  { id: "framer", label: "Framer Motion", url: "https://www.framer.com/motion", hugeicon: FramerIcon },
  { id: "figma", label: "Figma", url: "https://www.figma.com", hugeicon: FigmaIcon },
  {
    id: "cursor",
    label: "Cursor",
    url: "https://cursor.sh",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
      </svg>
    ),
  },
  { id: "vscode", label: "VS Code", url: "https://code.visualstudio.com", hugeicon: VisualStudioCodeIcon },
  {
    id: "claude",
    label: "Claude Code",
    url: "https://claude.com/claude-code",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.541Zm-.3712 10.2456 2.2914-5.9456 2.2914 5.9456Z" />
      </svg>
    ),
  },
  {
    id: "codex",
    label: "Codex",
    url: "https://openai.com/codex",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.1419.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654 2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
      </svg>
    ),
  },
  {
    id: "conductor",
    label: "Conductor",
    url: "https://conductor.build",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <rect x="3" y="4" width="4" height="16" rx="1.2" />
        <rect x="10" y="4" width="4" height="16" rx="1.2" />
        <rect x="17" y="4" width="4" height="16" rx="1.2" />
      </svg>
    ),
  },
  { id: "git", label: "Git", url: "https://git-scm.com", hugeicon: GitBranchIcon },
];

export default function Interests() {
  return (
    <motion.section
      className="flex flex-col gap-3"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center gap-3">
        <h2 id="stack" className="font-mono text-[10px] uppercase tracking-[0.22em] text-strong-foreground">
          <a href="#stack" className="heading-link">
            // Stack
          </a>
        </h2>
        <div className="flex-1 border-t border-dashed border-border" />
      </div>
      <div className="flex flex-wrap gap-1.5 mt-1">
        {stack.map((tech) => (
          <a
            key={tech.id}
            href={tech.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 whitespace-nowrap rounded-md
              bg-muted-background border border-border
              px-2.5 py-1 text-xs text-foreground
              hover:border-border-strong hover:text-primary
              focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary
              transition-colors"
          >
            <span className="text-muted-foreground group-hover:text-primary transition-colors">
              {tech.hugeicon ? (
                <HugeiconsIcon icon={tech.hugeicon} size={13} />
              ) : (
                tech.svg
              )}
            </span>
            {tech.label}
          </a>
        ))}
      </div>
    </motion.section>
  );
}
