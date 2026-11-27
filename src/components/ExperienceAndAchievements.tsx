"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Calendar,
  Gamepad2,
  GraduationCap,
  MapPin,
  Terminal,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ExperienceAndAchievements() {
  const { workExperience, achievements } = portfolioData;
  const [expandedAch, setExpandedAch] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedAch((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* WORK EXPERIENCE */}
      <section
        id="experience"
        className="site-container mt-[84px] md:mt-[112px]"
      >
        <SectionHeading
          title="Work Experience"
          subtitle="Software engineering roles, backend systems, and web development"
        />

        <div className="space-y-[18px]">
          {workExperience.length > 0 ? (
            workExperience.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="glass-card grid grid-cols-1 overflow-hidden rounded-[22px] md:grid-cols-[275px_minmax(0,1fr)]"
              >
                {/* Left Rail */}
                <div className="glass-rail flex flex-col justify-between border-b border-[#253052]/8 p-7 md:border-b-0 md:border-r">
                  <div>
                    <div className="glass-icon-box flex h-[72px] w-[72px] items-center justify-center rounded-[17px] text-[#202a48]">
                      <Briefcase className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 text-[24px] font-bold leading-tight tracking-[-0.02em] text-[#202a48]">
                      {item.company}
                    </h3>

                    <div className="mt-5 space-y-2.5 border-t border-[#253052]/8 pt-4 text-[13px] font-medium text-[#687187]">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-[#7a8398]" />
                        <span>{item.period}</span>
                      </div>
                      {item.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7a8398]" />
                          <span>{item.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {item.companyUrl && (
                    <div className="mt-6 pt-2">
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="accent-link inline-flex items-center gap-1 text-[13px] font-semibold underline decoration-[#5658cf]/35 underline-offset-4"
                      >
                        <span>Company Website</span>
                        <span>↗</span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Right Detail Area */}
                <div className="p-7 sm:px-8 sm:py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-[20px] font-bold tracking-[-0.02em] text-[#202a48]">
                      {item.role}
                    </h4>
                    {item.type && (
                      <span className="text-[12.5px] font-semibold text-[#7a8398]">
                        {item.type}
                      </span>
                    )}
                  </div>

                  {item.techStack.length > 0 && (
                    <div className="mt-3 inline-flex flex-wrap items-center gap-1.5 rounded-[7px] border border-[#253052]/10 bg-white/70 px-2.5 py-1 text-[11.5px] font-medium text-[#59647e]">
                      <span className="font-semibold text-[#253052]">
                        Stack:
                      </span>
                      <span>{item.techStack.join(" · ")}</span>
                    </div>
                  )}

                  <p className="mt-4 text-[13.5px] leading-[1.68] text-[#59647e]">
                    {item.summary}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-3.5 space-y-2 text-[13.5px] leading-[1.68] text-[#59647e]">
                      {item.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-[9px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#303a57]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            ))
          ) : (
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35 }}
              className="glass-card grid grid-cols-1 overflow-hidden rounded-[22px] md:grid-cols-[275px_minmax(0,1fr)]"
            >
              {/* Left Rail */}
              <div className="glass-rail flex flex-col justify-between border-b border-[#253052]/8 p-7 md:border-b-0 md:border-r">
                <div>
                  <div className="glass-icon-box flex h-[72px] w-[72px] items-center justify-center rounded-[17px] text-[#202a48]">
                    <Terminal className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#202a48]">
                    Open to Roles
                  </h3>

                  <div className="mt-5 space-y-2.5 border-t border-[#253052]/8 pt-4 text-[13px] font-medium text-[#687187]">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#7a8398]" />
                      <span>Available Now</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7a8398]" />
                      <span>Dhaka, Bangladesh</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href="#contact"
                    className="accent-link inline-flex items-center gap-1 text-[13px] font-semibold underline decoration-[#5658cf]/35 underline-offset-4"
                  >
                    <span>Get in Touch</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>

              {/* Right Detail Area */}
              <div className="p-7 sm:px-8 sm:py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-[20px] font-bold tracking-[-0.02em] text-[#202a48]">
                    Software Engineer &amp; Python Developer
                  </h4>
                  <span className="text-[12.5px] font-semibold text-[#7a8398]">
                    Internships &amp; Full-Time
                  </span>
                </div>

                <div className="mt-3 inline-flex flex-wrap items-center gap-1.5 rounded-[7px] border border-[#253052]/10 bg-white/70 px-2.5 py-1 text-[11.5px] font-medium text-[#59647e]">
                  <span className="font-semibold text-[#253052]">Focus:</span>
                  <span>
                    Django · Django REST · FastAPI · PostgreSQL · React · Next.js
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-[13.5px] leading-[1.68] text-[#59647e]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-[9px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#303a57]" />
                    <span>
                      Designing clean{" "}
                      <strong className="font-semibold text-[#303a57]">
                        RESTful APIs and backend services
                      </strong>{" "}
                      in Python with Django REST Framework and FastAPI.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-[9px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#303a57]" />
                    <span>
                      Structuring relational data models and queries across{" "}
                      <strong className="font-semibold text-[#303a57]">
                        PostgreSQL and MySQL
                      </strong>{" "}
                      alongside modern React and Next.js interfaces.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-[9px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#303a57]" />
                    <span>
                      Industry experience and internship entries will be updated
                      here as new milestones are added.
                    </span>
                  </li>
                </ul>
              </div>
            </motion.article>
          )}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section
        id="achievements"
        className="site-container mt-[84px] md:mt-[112px]"
      >
        <SectionHeading
          title="Achievements"
          subtitle="Awards, recognitions, and notable accomplishments"
        />

        {achievements.length > 0 ? (
          <div className="space-y-[18px]">
            {/* Hero Achievement Card */}
            {achievements[0] && (
              <motion.article
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="glass-card grid min-h-[280px] grid-cols-1 items-center gap-7 rounded-[24px] p-6 sm:p-7 md:grid-cols-[220px_minmax(0,1fr)]"
              >
                <div className="flex h-[200px] items-center justify-center rounded-[18px] bg-[#f8f8f6]/90 border border-[#253052]/6 md:h-[245px]">
                  <Award className="h-14 w-14 text-[#202a48]" />
                </div>
                <div className="flex h-full flex-col justify-between py-1">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#7a8398]">
                      {achievements[0].category} · {achievements[0].date}
                    </div>
                    <h3 className="mt-2 text-[26px] font-bold leading-tight tracking-[-0.03em] text-[#111a35] sm:text-[29px]">
                      {achievements[0].title}
                    </h3>
                    <div className="mt-1 text-[14px] font-semibold text-[#253052]">
                      {achievements[0].issuerOrEvent}
                      {achievements[0].badge ? ` · ${achievements[0].badge}` : ""}
                    </div>
                    <p className="mt-3 text-[14.5px] leading-[1.68] text-[#59647e]">
                      {achievements[0].description}
                    </p>
                  </div>
                  {achievements[0].link && (
                    <div className="mt-5 border-t border-[#253052]/8 pt-4">
                      <a
                        href={achievements[0].link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="accent-link inline-flex items-center gap-1 text-[13px] font-semibold"
                      >
                        <span>View details</span>
                        <span>↗</span>
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            )}

            {/* Highlight Grid */}
            {achievements.length > 1 && (
              <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
                {achievements.slice(1).map((item, idx) => {
                  const isOpen = !!expandedAch[item.id];
                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      className="glass-card flex min-h-[238px] flex-col justify-between rounded-[20px] p-5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="glass-icon-box flex h-[68px] w-[68px] items-center justify-center rounded-[16px] text-[#202a48]">
                            <Award className="h-7 w-7" />
                          </div>
                          <span className="text-[11.5px] font-semibold text-[#7a8398]">
                            {item.date}
                          </span>
                        </div>

                        <h3 className="mt-4 text-[17px] font-bold tracking-[-0.02em] text-[#202a48]">
                          {item.title}
                        </h3>
                        <div className="mt-0.5 text-[12.5px] font-semibold text-[#59647e]">
                          {item.issuerOrEvent}
                          {item.badge ? ` · ${item.badge}` : ""}
                        </div>

                        <p
                          className={`mt-2.5 text-[13.5px] leading-[1.6] text-[#667085] ${
                            isOpen ? "" : "line-clamp-3"
                          }`}
                        >
                          {item.description}
                        </p>

                        {item.description.length > 110 && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(item.id)}
                            className="accent-link mt-1.5 text-[12px] font-semibold"
                          >
                            {isOpen ? "Show less" : "Read more"}
                          </button>
                        )}
                      </div>

                      {item.link && (
                        <div className="mt-4 border-t border-[#253052]/8 pt-3">
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="accent-link inline-flex items-center gap-1 text-[12.5px] font-semibold"
                          >
                            <span>View highlight</span>
                            <span>↗</span>
                          </a>
                        </div>
                      )}
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="grid gap-[18px] md:grid-cols-2">
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="glass-card flex min-h-[238px] flex-col justify-between rounded-[20px] p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="glass-icon-box flex h-[68px] w-[68px] items-center justify-center rounded-[16px] text-[#202a48]">
                    <Gamepad2 className="h-7 w-7" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#7a8398]">
                    Esports
                  </span>
                </div>

                <h3 className="mt-4 text-[18px] font-bold tracking-[-0.02em] text-[#202a48]">
                  Professional Esports Competitor &amp; Gaming Head
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#667085]">
                  Competing professionally in esports while serving as Executive
                  Head of Gaming and Junior Executive of Gaming at NITER
                  Computer Club (2024–2026). Tournament highlights and podium
                  records will be added here.
                </p>
              </div>

              <div className="mt-5 border-t border-[#253052]/8 pt-3.5">
                <a
                  href="#leadership"
                  className="accent-link inline-flex items-center gap-1 text-[12.5px] font-semibold"
                >
                  <span>Leadership Timeline</span>
                  <span>↗</span>
                </a>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="glass-card flex min-h-[238px] flex-col justify-between rounded-[20px] p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="glass-icon-box flex h-[68px] w-[68px] items-center justify-center rounded-[16px] text-[#202a48]">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#7a8398]">
                    Academic · GPA 5.00
                  </span>
                </div>

                <h3 className="mt-4 text-[18px] font-bold tracking-[-0.02em] text-[#202a48]">
                  HSC Science Perfect GPA 5.00 — Dhaka Imperial College
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#667085]">
                  Graduated with a perfect GPA 5.00 / 5.00 in Science (2019–2021)
                  and currently pursuing B.Sc. in Computer Science and
                  Engineering at NITER. Additional hackathons and honors will be
                  updated here.
                </p>
              </div>

              <div className="mt-5 border-t border-[#253052]/8 pt-3.5">
                <a
                  href="#education"
                  className="accent-link inline-flex items-center gap-1 text-[12.5px] font-semibold"
                >
                  <span>Education Details</span>
                  <span>↗</span>
                </a>
              </div>
            </motion.article>
          </div>
        )}
      </section>
    </>
  );
}
