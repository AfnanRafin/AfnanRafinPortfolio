"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Award,
  Briefcase,
  Camera,
  ChevronDown,
  Code2,
  FileText,
  FolderGit2,
  GraduationCap,
  Mail,
  Menu,
  Users,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface NavbarProps {
  onOpenPhotoModal: () => void;
  onOpenResume: () => void;
}

const mainNavItems = [
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Achievements", href: "#achievements", icon: Award },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Leadership", href: "#leadership", icon: Users },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Contact", href: "#contact", icon: Mail },
];

export function Navbar({ onOpenPhotoModal, onOpenResume }: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const lastScrollY = useRef(0);
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 110 && currentY > lastScrollY.current + 6) {
        setHidden(true);
        setMoreOpen(false);
      } else if (currentY < lastScrollY.current - 6 || currentY <= 80) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleResumeClick = () => {
    setMoreOpen(false);
    setMobileOpen(false);
    if (portfolioData.resume.url) {
      window.open(portfolioData.resume.url, "_blank", "noopener,noreferrer");
    } else {
      onOpenResume();
    }
  };

  return (
    <div
      className={`sticky top-0 z-40 px-5 pt-[14px] transition-transform duration-300 ease-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <header className="glass-nav mx-auto flex min-h-[62px] max-w-[1240px] items-center justify-between rounded-[20px] px-4 py-2 sm:px-5">
        {/* Signature Brand Logo */}
        <a
          href="#greeting"
          className="font-signature text-[28px] font-bold leading-none text-[#202a48] transition-colors hover:text-[#5658cf]"
        >
          {portfolioData.profile.name}
        </a>

        {/* Desktop Single-Row Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-[10px] px-3 py-2.5 text-[12px] font-semibold text-[#4d5875] transition-colors hover:bg-[#5b5cf0]/10 hover:text-[#4f50d8]"
              >
                <Icon className="h-3.5 w-3.5 opacity-80" />
                <span>{item.label}</span>
              </a>
            );
          })}

          {/* Clickable More Dropdown */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              onClick={() => setMoreOpen((p) => !p)}
              className="inline-flex items-center gap-1 rounded-[10px] px-3 py-2.5 text-[12px] font-semibold text-[#4d5875] transition-colors hover:bg-[#5b5cf0]/10 hover:text-[#4f50d8]"
            >
              <span>More</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <div className="glass-dropdown absolute right-0 top-full mt-2 w-[200px] rounded-[16px] p-1.5">
                <button
                  type="button"
                  onClick={handleResumeClick}
                  className="flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[12px] font-semibold text-[#4d5875] transition-colors hover:bg-[#5b5cf0]/10 hover:text-[#4f50d8]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>CV / Resume</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    onOpenPhotoModal();
                  }}
                  className="flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[12px] font-semibold text-[#4d5875] transition-colors hover:bg-[#5b5cf0]/10 hover:text-[#4f50d8]"
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>Profile Picture</span>
                </button>
                <a
                  href="https://github.com/AfnanRafin"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMoreOpen(false)}
                  className="flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-[12px] font-semibold text-[#4d5875] transition-colors hover:bg-[#5b5cf0]/10 hover:text-[#4f50d8]"
                >
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/afnan-rafin-0ab0b2323/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMoreOpen(false)}
                  className="flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-[12px] font-semibold text-[#4d5875] transition-colors hover:bg-[#5b5cf0]/10 hover:text-[#4f50d8]"
                >
                  <span>LinkedIn</span>
                  <span>↗</span>
                </a>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] text-[#4d5875] transition-colors hover:bg-[#5b5cf0]/10 hover:text-[#4f50d8] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="glass-dropdown mx-auto mt-2 max-w-[1240px] rounded-[18px] p-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-[10px] px-3 py-2.5 text-[12px] font-semibold text-[#4d5875] hover:bg-[#5b5cf0]/10 hover:text-[#4f50d8]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleResumeClick}
              className="flex items-center gap-2 rounded-[10px] px-3 py-2.5 text-left text-[12px] font-semibold text-[#4d5875] hover:bg-[#5b5cf0]/10 hover:text-[#4f50d8]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>CV / Resume</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
