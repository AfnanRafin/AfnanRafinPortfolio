import React from "react";
import {
  Braces,
  Gamepad2,
  Linkedin,
  Mail,
  Network,
} from "lucide-react";
import {
  siC,
  siCplusplus,
  siCss,
  siDart,
  siDiscord,
  siDjango,
  siFacebook,
  siFastapi,
  siGit,
  siGithub,
  siHtml5,
  siInstagram,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSpotify,
  siTypescript,
  siVercel,
  siWhatsapp,
  siX,
  type SimpleIcon,
} from "simple-icons";
import type { SkillIconKey, SocialLinkItem } from "@/data/portfolio";

function SimpleSvg({
  icon,
  className = "h-4 w-4",
}: {
  icon: SimpleIcon;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}

export function SkillIcon({
  icon,
  className = "h-4 w-4",
}: {
  icon: SkillIconKey;
  className?: string;
}) {
  switch (icon) {
    case "python":
      return <SimpleSvg icon={siPython} className={className} />;
    case "c":
      return <SimpleSvg icon={siC} className={className} />;
    case "cplusplus":
      return <SimpleSvg icon={siCplusplus} className={className} />;
    case "dart":
      return <SimpleSvg icon={siDart} className={className} />;
    case "typescript":
      return <SimpleSvg icon={siTypescript} className={className} />;
    case "react":
      return <SimpleSvg icon={siReact} className={className} />;
    case "nextjs":
      return <SimpleSvg icon={siNextdotjs} className={className} />;
    case "html":
      return <SimpleSvg icon={siHtml5} className={className} />;
    case "css":
      return <SimpleSvg icon={siCss} className={className} />;
    case "django":
      return <SimpleSvg icon={siDjango} className={className} />;
    case "drf":
      return <Braces className={className} aria-hidden="true" />;
    case "fastapi":
      return <SimpleSvg icon={siFastapi} className={className} />;
    case "nodejs":
      return <SimpleSvg icon={siNodedotjs} className={className} />;
    case "mysql":
      return <SimpleSvg icon={siMysql} className={className} />;
    case "postgresql":
      return <SimpleSvg icon={siPostgresql} className={className} />;
    case "git":
      return <SimpleSvg icon={siGit} className={className} />;
    case "github":
      return <SimpleSvg icon={siGithub} className={className} />;
    case "vercel":
      return <SimpleSvg icon={siVercel} className={className} />;
    case "system-design":
      return <Network className={className} aria-hidden="true" />;
    case "esports":
      return <Gamepad2 className={className} aria-hidden="true" />;
  }
}

export function SocialIcon({
  id,
  className = "h-4 w-4",
}: {
  id: SocialLinkItem["id"];
  className?: string;
}) {
  switch (id) {
    case "github":
      return <SimpleSvg icon={siGithub} className={className} />;
    case "linkedin":
      return <Linkedin className={className} aria-hidden="true" />;
    case "email":
      return <Mail className={className} aria-hidden="true" />;
    case "whatsapp":
      return <SimpleSvg icon={siWhatsapp} className={className} />;
    case "x":
      return <SimpleSvg icon={siX} className={className} />;
    case "facebook":
      return <SimpleSvg icon={siFacebook} className={className} />;
    case "instagram":
      return <SimpleSvg icon={siInstagram} className={className} />;
    case "discord":
      return <SimpleSvg icon={siDiscord} className={className} />;
    case "spotify":
      return <SimpleSvg icon={siSpotify} className={className} />;
  }
}

export function NccEmblem({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="4" width="24" height="24" rx="6" />
      <path d="M10 20V12l5 8v-8" />
      <path d="M22 13.5a3.5 3.5 0 1 0 0 5" />
    </svg>
  );
}
