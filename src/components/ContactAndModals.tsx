"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Check,
  FileText,
  Mail,
  X,
} from "lucide-react";
import { getGmailComposeUrl, portfolioData } from "@/data/portfolio";
import { SocialIcon } from "./MonochromeIcons";

interface ContactSectionProps {
  onOpenResumeModal: () => void;
}

export function ContactSection({ onOpenResumeModal }: ContactSectionProps) {
  const { contact, resume } = portfolioData;
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(contact.discordHandle);
      setCopiedDiscord(true);
      setTimeout(() => setCopiedDiscord(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleResume = () => {
    if (resume.url) {
      window.open(resume.url, "_blank", "noopener,noreferrer");
    } else {
      onOpenResumeModal();
    }
  };

  const gridLinks = [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/AfnanRafin",
      icon: <SocialIcon id="github" className="h-3.5 w-3.5" />,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/afnan-rafin/",
      icon: <SocialIcon id="linkedin" className="h-3.5 w-3.5" />,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: contact.whatsappHref,
      icon: <SocialIcon id="whatsapp" className="h-3.5 w-3.5" />,
    },
    {
      id: "email",
      label: "Email",
      href: getGmailComposeUrl(contact.email),
      icon: <Mail className="h-3.5 w-3.5" />,
    },
    {
      id: "x",
      label: "Twitter / X",
      href: "https://x.com/AfnanRafin15458",
      icon: <SocialIcon id="x" className="h-3.5 w-3.5" />,
    },
    {
      id: "discord",
      label: copiedDiscord ? "Copied rafin_t" : "Discord",
      onClick: handleCopyDiscord,
      icon: copiedDiscord ? (
        <Check className="h-3.5 w-3.5 text-[#5658cf]" />
      ) : (
        <SocialIcon id="discord" className="h-3.5 w-3.5" />
      ),
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/Legendary.rafin",
      icon: <SocialIcon id="facebook" className="h-3.5 w-3.5" />,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/afnan_rafin/",
      icon: <SocialIcon id="instagram" className="h-3.5 w-3.5" />,
    },
    {
      id: "spotify",
      label: "Spotify",
      href: "https://open.spotify.com/user/31svc4xdrovzbk7yzqsmqeu32dsq?si=093a396bf9d44365",
      icon: <SocialIcon id="spotify" className="h-3.5 w-3.5" />,
    },
    {
      id: "resume",
      label: "CV / Resume",
      onClick: handleResume,
      icon: <FileText className="h-3.5 w-3.5" />,
    },
  ];

  return (
    <section
      id="contact"
      className="site-container mt-[84px] border-t border-[#253052]/9 pb-[72px] pt-[42px] md:mt-[112px]"
    >
      {/* Header */}
      <div>
        <h2 className="text-[clamp(34px,3.8vw,50px)] font-bold leading-[1.1] tracking-[-0.028em] text-[#111a35]">
          Contact Me
        </h2>
        <p className="mt-3 max-w-[680px] text-[15px] font-medium leading-[1.65] text-[#687187]">
          Interested in working together or discussing software engineering,
          Python backends, or esports? Feel free to reach out.
        </p>
      </div>

      {/* Bottom 5-Column Minimal Link Grid */}
      <div className="mt-12 grid grid-cols-1 gap-x-[28px] sm:grid-cols-2 lg:grid-cols-5">
        {gridLinks.map((item) => {
          if (item.onClick) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="group flex items-center justify-between border-b border-[#253052]/9 py-3.5 text-left text-[13px] font-semibold text-[#27314f] transition-colors hover:text-[#5658cf]"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <span className="glass-icon-box flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[9px] text-[#4f5b78] transition-colors group-hover:text-[#5658cf]">
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="text-[#7a8398] transition-colors group-hover:text-[#5658cf]">
                  ↗
                </span>
              </button>
            );
          }

          return (
            <a
              key={item.id}
              href={item.href}
              target={item.href?.startsWith("http") ? "_blank" : undefined}
              rel={
                item.href?.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="group flex items-center justify-between border-b border-[#253052]/9 py-3.5 text-[13px] font-semibold text-[#27314f] transition-colors hover:text-[#5658cf]"
            >
              <span className="inline-flex min-w-0 items-center gap-2.5">
                <span className="glass-icon-box flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[9px] text-[#4f5b78] transition-colors group-hover:text-[#5658cf]">
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              <span className="text-[#7a8398] transition-colors group-hover:text-[#5658cf]">
                ↗
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 260);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#greeting"
      id="topButton"
      aria-label="Back to top"
      className="fixed bottom-[20px] right-[30px] z-40 flex h-[44px] w-[44px] items-center justify-center rounded-[14px] border border-[#253052]/12 bg-white/78 text-[#5f697f] shadow-[0_12px_28px_rgba(40,49,94,0.12)] backdrop-blur-[16px] saturate-[1.15] transition-all hover:-translate-y-0.5 hover:text-[#5658cf]"
    >
      <ArrowUp className="h-4 w-4" />
    </a>
  );
}

interface PhotoModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProfilePhotoModal({ open, onClose }: PhotoModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12192e]/42 p-4 backdrop-blur-[9px]"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-[28px] border border-white/90 bg-[#fafafc] p-4 shadow-[0_24px_70px_rgba(18,25,46,0.22)]"
          >
            <div className="mb-3 flex items-center justify-between gap-2 px-1">
              <span className="text-[12.5px] font-semibold text-[#202a48]">
                {portfolioData.profile.profileCaption}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.profile.profileImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="accent-link text-[11.5px] font-semibold"
                >
                  Open full image ↗
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close photo preview"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#253052]/10 bg-white text-[#5f697f] transition-colors hover:text-[#111a35]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="overflow-hidden rounded-[20px] bg-white">
              <img
                src={portfolioData.profile.profileImage}
                alt="Afnan Rafin full photo"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { contact } = portfolioData;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12192e]/42 p-4 backdrop-blur-[9px]"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[28px] border border-white/90 bg-[#fafafc] p-6 shadow-[0_24px_70px_rgba(18,25,46,0.22)]"
          >
            <div className="flex items-start justify-between">
              <div className="glass-icon-box flex h-11 w-11 items-center justify-center rounded-[14px] text-[#202a48]">
                <FileText className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV dialog"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#253052]/10 bg-white text-[#5f697f] transition-colors hover:text-[#111a35]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="mt-4 text-[20px] font-bold tracking-[-0.02em] text-[#111a35]">
              CV / Resume
            </h3>
            <p className="mt-2 text-[14px] leading-[1.65] text-[#667085]">
              My downloadable PDF resume slot is reserved and ready for upload.
              Recruiters can request the latest copy directly via email or
              WhatsApp.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={getGmailComposeUrl(
                  contact.email,
                  "Request for CV / Resume — Afnan Rafin"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-[12px] bg-[#5658cf] px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#3f41b8]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Request via Email</span>
              </a>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex flex-1 items-center justify-center gap-2 rounded-[12px] px-4 py-2.5 text-[12.5px] font-semibold text-[#202a48] hover:text-[#5658cf]"
              >
                <SocialIcon id="whatsapp" className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
