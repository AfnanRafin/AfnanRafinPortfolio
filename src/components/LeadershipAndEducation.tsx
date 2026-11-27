"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { NccEmblem } from "./MonochromeIcons";
import { SectionHeading } from "./SectionHeading";

export function LeadershipAndEducation() {
  const { leadership, education } = portfolioData;

  return (
    <>
      {/* LEADERSHIP */}
      <section
        id="leadership"
        className="site-container mt-[84px] md:mt-[112px]"
      >
        <SectionHeading
          title="Leadership"
          subtitle="Student organizations, teams, and gaming communities I’ve led"
        />

        <div className="grid gap-[18px]">
          {leadership.map((org, idx) => (
            <motion.article
              key={org.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="glass-card rounded-[20px] p-6"
            >
              {/* Top Header */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="glass-icon-box flex h-[62px] w-[62px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-white p-1.5 text-[#202a48]">
                    {org.logo ? (
                      <img
                        src={org.logo}
                        alt={`${org.organization} logo`}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <NccEmblem className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7a8398]">
                      STUDENT ORGANIZATION · {org.employmentType}
                    </div>
                    <h3 className="mt-1 text-[20px] font-bold tracking-[-0.02em] text-[#202a48]">
                      {org.organization}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Metadata Bar (Top & Bottom Bordered like reference) */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#253052]/8 py-3 text-[12.5px] font-medium text-[#687187]">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#7a8398]" />
                  <span>{org.totalDuration}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#7a8398]" />
                  <span>{org.location}</span>
                </span>
              </div>

              {/* Multi-Role Timeline */}
              <div className="mt-5">
                <div className="mb-3.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7a8398]">
                  ROLES &amp; PROGRESSION
                </div>
                <div className="relative space-y-5 pl-6 before:absolute before:left-[6px] before:top-2 before:h-[calc(100%-16px)] before:w-[2px] before:bg-[#253052]/12">
                  {org.roles.map((role, rIdx) => {
                    const isCurrent = role.period
                      .toLowerCase()
                      .includes("present");
                    return (
                      <div key={`${role.title}-${rIdx}`} className="relative">
                        <span
                          className={`absolute -left-[23px] top-[6px] h-[10px] w-[10px] rounded-full border-2 ${
                            isCurrent
                              ? "border-[#5658cf] bg-[#5658cf]/20"
                              : "border-[#7a8398] bg-[#fafaf8]"
                          }`}
                        />
                        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                          <h4 className="text-[15.5px] font-bold text-[#202a48]">
                            {role.title}
                          </h4>
                          <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#687187]">
                            <Calendar className="h-3.5 w-3.5 text-[#7a8398]" />
                            {role.period}
                          </span>
                        </div>

                        {role.location && (
                          <div className="mt-0.5 text-[12.5px] text-[#7a8398]">
                            {role.location}
                          </div>
                        )}

                        {role.skills && role.skills.length > 0 && (
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            {role.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-[7px] border border-[#253052]/10 bg-white/75 px-2 py-0.5 text-[11px] font-medium text-[#59647e]"
                              >
                                {skill}
                              </span>
                            ))}
                            {role.extraSkillsCount &&
                              role.extraSkillsCount > 0 && (
                                <span className="text-[11px] font-medium text-[#7a8398]">
                                  +{role.extraSkillsCount} skills
                                </span>
                              )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* EDUCATION (Single Unified Rounded Glass Container like Reference) */}
      <section
        id="education"
        className="site-container mt-[84px] md:mt-[112px]"
      >
        <SectionHeading
          title="Education"
          subtitle="Academic background in Computer Science and Engineering"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35 }}
          className="glass-card divide-y divide-[#253052]/8 overflow-hidden rounded-[22px]"
        >
          {education.map((edu) => {
            const levelTag = edu.id === "niter" ? "BSC" : "HSC";
            return (
              <article
                key={edu.id}
                className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-7"
              >
                {/* 72x72 Rounded 19px Logo Container */}
                <div className="glass-icon-box flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-[19px] bg-white p-2">
                  <img
                    src={edu.logo}
                    alt={`${edu.institution} crest`}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-[7px] border border-[#253052]/12 bg-white/85 px-2 py-0.5 text-[10.5px] font-bold tracking-[0.06em] text-[#5658cf]">
                      {levelTag}
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#7a8398]">
                      {edu.period}
                    </span>
                    <span className="text-[12.5px] font-medium text-[#7a8398]">
                      · {edu.location}
                    </span>
                  </div>

                  <h3 className="mt-2 text-[20px] font-bold leading-snug tracking-[-0.02em] text-[#202a48]">
                    {edu.institution}
                  </h3>

                  <p className="mt-1 text-[14.5px] font-semibold text-[#59647e]">
                    {edu.degree} in {edu.field} ·{" "}
                    <span className="text-[#253052]">{edu.statusOrGrade}</span>
                  </p>

                  {edu.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-[13.5px] leading-[1.65] text-[#667085]">
                      {edu.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5">
                          <span className="mt-[9px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#303a57]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </motion.div>
      </section>
    </>
  );
}
