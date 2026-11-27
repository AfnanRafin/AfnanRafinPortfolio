"use client";

import React, { useState } from "react";
import {
  BackToTopButton,
  ContactSection,
  ProfilePhotoModal,
  ResumeModal,
} from "./ContactAndModals";
import { ExperienceAndAchievements } from "./ExperienceAndAchievements";
import { HeroSection } from "./HeroSection";
import { LeadershipAndEducation } from "./LeadershipAndEducation";
import { Navbar } from "./Navbar";
import { SkillsAndProjects } from "./SkillsAndProjects";

if (typeof document !== "undefined") {
  document
    .querySelectorAll("[bis_skin_checked]")
    .forEach((el) => el.removeAttribute("bis_skin_checked"));
}

export function PortfolioClient() {
  const [photoOpen, setPhotoOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div id="top" suppressHydrationWarning className="min-h-screen bg-[#fafaf8] text-[#17213d]">
      <Navbar
        onOpenPhotoModal={() => setPhotoOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection onOpenPhotoModal={() => setPhotoOpen(true)} />
        <ExperienceAndAchievements />
        <SkillsAndProjects />
        <LeadershipAndEducation />
        <ContactSection onOpenResumeModal={() => setResumeOpen(true)} />
      </main>

      <BackToTopButton />

      <ProfilePhotoModal
        open={photoOpen}
        onClose={() => setPhotoOpen(false)}
      />
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
