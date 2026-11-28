"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SocialIcon } from "./MonochromeIcons";

interface HeroSectionProps {
  onOpenPhotoModal: () => void;
}

export function HeroSection({ onOpenPhotoModal }: HeroSectionProps) {
  const { profile, contact } = portfolioData;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="greeting"
      className="site-container mb-[96px] mt-[56px] py-8 md:mt-[80px]"
    >
      <div className="grid grid-cols-1 items-center gap-[clamp(40px,5vw,72px)] md:grid-cols-[minmax(0,1fr)_minmax(260px,340px)]">
        {/* Left Bio Column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          <h1 className="text-[clamp(38px,4.4vw,64px)] font-bold leading-[1.04] tracking-[-0.03em] text-[#111a35] lg:whitespace-nowrap">
            Hi, I&apos;m {profile.name}
          </h1>

          {/* Primary Paragraph */}
          <p className="mt-6 text-[18px] font-medium leading-[1.62] tracking-[-0.012em] text-[#59647e] sm:text-[21px]">
            <strong className="font-semibold text-[#253052]">
              Software Engineer
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-[#253052]">
              Python Developer
            </strong>{" "}
            building scalable backends with{" "}
            <strong className="font-semibold text-[#253052]">Django</strong>,{" "}
            <strong className="font-semibold text-[#253052]">
              Django REST
            </strong>
            ,{" "}
            <strong className="font-semibold text-[#253052]">FastAPI</strong>,
            and{" "}
            <strong className="font-semibold text-[#253052]">PostgreSQL</strong>{" "}
            | Full-stack web apps with{" "}
            <strong className="font-semibold text-[#253052]">React</strong> &amp;{" "}
            <strong className="font-semibold text-[#253052]">Next.js</strong>
          </p>

          {/* Reference Short Divider */}
          <div className="mx-auto my-4 h-[2px] w-[56px] rounded-full bg-[#253052]/16 md:mx-0" />

          {/* Secondary Paragraph (User Bio) */}
          <p className="text-[18px] font-medium leading-[1.62] tracking-[-0.012em] text-[#59647e] sm:text-[21px]">
            Final-year{" "}
            <strong className="font-semibold text-[#253052]">
              Computer Science and Engineering
            </strong>{" "}
            student at{" "}
            <strong className="font-semibold text-[#253052]">NITER</strong> and
            a{" "}
            <strong className="font-semibold text-[#253052]">
              professional gamer
            </strong>
            . Whether debugging code or adapting mid-match, I love figuring out
            what to try next.
          </p>

          {/* Frosted Monochrome Social Squares */}
          <div className="mt-[26px] flex flex-wrap items-center justify-center gap-2 md:justify-start">
            {contact.socials.map((social) => {
              const isCopied = copiedId === social.id;
              if (!social.href && social.copyValue) {
                return (
                  <button
                    key={social.id}
                    type="button"
                    onClick={() => handleCopy(social.id, social.copyValue!)}
                    title={
                      isCopied
                        ? `Copied ${social.copyValue}`
                        : `${social.label}: ${social.handle} (Click to copy)`
                    }
                    aria-label={`Copy ${social.label} username ${social.copyValue}`}
                    className="glass-social-btn relative inline-flex h-[2.45rem] w-[2.45rem] items-center justify-center rounded-[12px]"
                  >
                    {isCopied ? (
                      <Check className="h-4 w-4 text-[#5658cf]" />
                    ) : (
                      <SocialIcon id={social.id} className="h-4 w-4" />
                    )}
                    {isCopied && (
                      <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#111a35] px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                        Copied {social.copyValue}
                      </span>
                    )}
                  </button>
                );
              }

              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.href?.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href?.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  title={`${social.label}: ${social.handle}`}
                  aria-label={social.label}
                  className="glass-social-btn inline-flex h-[2.45rem] w-[2.45rem] items-center justify-center rounded-[12px]"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Right Circular Portrait (Matching Reference Site) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="order-first mx-auto md:order-last md:ml-auto md:mr-0"
        >
          <button
            type="button"
            onClick={onOpenPhotoModal}
            title="Click to open profile picture"
            aria-label="Open Afnan Rafin profile picture"
            className="group relative block h-[240px] w-[240px] cursor-pointer overflow-hidden rounded-full shadow-[0_24px_60px_rgba(40,49,94,0.18)] ring-1 ring-transparent transition-all duration-300 hover:shadow-[0_28px_70px_rgba(40,49,94,0.24)] hover:ring-[#5658cf]/25 sm:h-[300px] sm:w-[300px] lg:h-[340px] lg:w-[340px]"
          >
            <img
              src={profile.profileImage}
              alt="Afnan Rafin"
              className="h-full w-full object-cover object-[47%_36%] saturate-[0.92] contrast-[1.03] transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
