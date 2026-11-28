"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  FolderGit2,
  Globe,
  Layers,
  Server,
  Wrench,
} from "lucide-react";
import { portfolioData, type SkillCategory } from "@/data/portfolio";
import { SkillIcon } from "./MonochromeIcons";
import { SectionHeading } from "./SectionHeading";

function getCategoryBadgeIcon(id: string) {
  switch (id) {
    case "languages":
      return <Code2 className="h-3.5 w-3.5" />;
    case "frontend":
      return <Globe className="h-3.5 w-3.5" />;
    case "backend":
      return <Server className="h-3.5 w-3.5" />;
    case "databases":
      return <Database className="h-3.5 w-3.5" />;
    default:
      return <Wrench className="h-3.5 w-3.5" />;
  }
}

function SkillColumnCard({
  categories,
  delay = 0,
}: {
  categories: SkillCategory[];
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay }}
      className="glass-card flex flex-col divide-y divide-[#253052]/8 rounded-[22px] p-6"
    >
      {categories.map((cat, idx) => (
        <div
          key={cat.id}
          className={idx === 0 ? "pb-5" : idx === categories.length - 1 ? "pt-5" : "py-5"}
        >
          <div className="flex items-center gap-2.5">
            <span className="glass-icon-box flex h-[26px] w-[26px] items-center justify-center rounded-[8px] text-[#202a48]">
              {getCategoryBadgeIcon(cat.id)}
            </span>
            <h3 className="text-[12px] font-bold tracking-[0.02em] text-[#202a48]">
              {cat.label}
            </h3>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {cat.items.map((skill) => (
              <span
                key={`${cat.id}-${skill.name}`}
                className="glass-skill-pill inline-flex min-h-[31px] items-center gap-1.5 rounded-[9px] px-[9px] py-[7px] text-[10.5px] font-medium"
              >
                <SkillIcon icon={skill.icon} className="h-3 w-3 shrink-0" />
                <span>{skill.name}</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  );
}

export function SkillsAndProjects() {
  const { skillCategories, projects } = portfolioData;
  const [expandedProjects, setExpandedProjects] = useState<
    Record<string, boolean>
  >({});

  const toggleProject = (id: string) => {
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Group into 3 balanced columns matching reference site
  const byId = Object.fromEntries(skillCategories.map((c) => [c.id, c]));
  const col1 = [byId.languages, byId.databases].filter(Boolean);
  const col2 = [byId.frontend, byId.backend].filter(Boolean);
  const col3 = [byId.other].filter(Boolean);

  return (
    <>
      {/* SKILLS */}
      <section id="skills" className="site-container mt-[84px] md:mt-[112px]">
        <SectionHeading
          title="Skills"
          subtitle="Technologies, frameworks, and tools across backend, frontend, databases"
        />

        <div className="grid gap-[18px] lg:grid-cols-3">
          <SkillColumnCard categories={col1} delay={0} />
          <SkillColumnCard categories={col2} delay={0.05} />
          <SkillColumnCard categories={col3} delay={0.1} />
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="site-container mt-[84px] md:mt-[112px]">
        <SectionHeading
          title="Projects"
          subtitle="Selected web applications, backend APIs, and software tools I’m building"
        />

        {projects.length > 0 ? (
          <div
            className={`grid gap-[18px] md:grid-cols-2 ${
              projects.length >= 3 ? "lg:grid-cols-3" : ""
            }`}
          >
            {projects.map((project, idx) => {
              const isOpen = !!expandedProjects[project.id];
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="glass-card flex flex-col justify-between rounded-[20px] p-[22px]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="glass-icon-box flex h-[50px] w-[50px] items-center justify-center rounded-[14px] text-[#202a48]">
                        <FolderGit2 className="h-5 w-5" />
                      </div>
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7a8398]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[19px] font-bold leading-snug tracking-[-0.02em] text-[#202a48]">
                      {project.title}
                    </h3>

                    <p
                      className={`mt-2 text-[13.5px] leading-[1.62] text-[#667085] ${
                        isOpen ? "" : "line-clamp-3"
                      }`}
                    >
                      {project.description}
                    </p>

                    {project.description.length > 110 && (
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        className="accent-link mt-1.5 text-[12px] font-semibold"
                      >
                        {isOpen ? "Show less" : "Read more"}
                      </button>
                    )}

                    {/* Dot-separated plain tech string matching reference */}
                    <div className="mt-4 text-[12px] font-medium text-[#737d92]">
                      {project.techStack.join(" · ")}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#253052]/8 pt-3.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="accent-link inline-flex items-center gap-1 text-[12.5px] font-semibold"
                      >
                        <span>Repository</span>
                        <span>↗</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="accent-link inline-flex items-center gap-1 text-[12.5px] font-semibold"
                      >
                        <span>Live Website</span>
                        <span>↗</span>
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}

            {projects.length === 1 && (
              <motion.article
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="glass-card flex flex-col justify-between rounded-[20px] p-[22px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="glass-icon-box flex h-[50px] w-[50px] items-center justify-center rounded-[14px] text-[#202a48]">
                      <Server className="h-5 w-5" />
                    </div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7a8398]">
                      NEXT BUILD · RESERVED
                    </span>
                  </div>

                  <h3 className="mt-4 text-[19px] font-bold tracking-[-0.02em] text-[#202a48]">
                    Python &amp; Full-Stack Builds Coming Soon
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.62] text-[#667085]">
                    Dedicated slot ready for upcoming Django REST, FastAPI,
                    PostgreSQL, and Next.js web projects.
                  </p>

                  <div className="mt-4 text-[12px] font-medium text-[#737d92]">
                    Python · Django REST · FastAPI · PostgreSQL · Next.js
                  </div>
                </div>

                <div className="mt-5 border-t border-[#253052]/8 pt-3.5">
                  <a
                    href="https://github.com/AfnanRafin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-link inline-flex items-center gap-1 text-[12.5px] font-semibold"
                  >
                    <span>View @AfnanRafin</span>
                    <span>↗</span>
                  </a>
                </div>
              </motion.article>
            )}
          </div>
        ) : (
          <div className="grid gap-[18px] md:grid-cols-2">
            {/* Blueprint Slot 1 */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="glass-card flex flex-col justify-between rounded-[20px] p-[22px]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="glass-icon-box flex h-[50px] w-[50px] items-center justify-center rounded-[14px] text-[#202a48]">
                    <Server className="h-5 w-5" />
                  </div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7a8398]">
                    BACKEND API · RESERVED
                  </span>
                </div>

                <h3 className="mt-4 text-[19px] font-bold tracking-[-0.02em] text-[#202a48]">
                  Python &amp; FastAPI / Django REST Builds
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.62] text-[#667085]">
                  Dedicated space prepared for upcoming backend APIs, database
                  architectures, and scalable web service repositories.
                </p>

                <div className="mt-4 text-[12px] font-medium text-[#737d92]">
                  Python · Django REST · FastAPI · PostgreSQL · MySQL
                </div>
              </div>

              <div className="mt-5 border-t border-[#253052]/8 pt-3.5">
                <a
                  href="https://github.com/AfnanRafin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="accent-link inline-flex items-center gap-1 text-[12.5px] font-semibold"
                >
                  <span>Explore GitHub Repositories</span>
                  <span>↗</span>
                </a>
              </div>
            </motion.article>

            {/* Blueprint Slot 2 */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="glass-card flex flex-col justify-between rounded-[20px] p-[22px]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="glass-icon-box flex h-[50px] w-[50px] items-center justify-center rounded-[14px] text-[#202a48]">
                    <Layers className="h-5 w-5" />
                  </div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7a8398]">
                    WEB PLATFORM · RESERVED
                  </span>
                </div>

                <h3 className="mt-4 text-[19px] font-bold tracking-[-0.02em] text-[#202a48]">
                  Full-Stack React &amp; Next.js Applications
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.62] text-[#667085]">
                  Dedicated slot ready for full-stack TypeScript web platforms,
                  dashboards, and Vercel deployments to be linked here.
                </p>

                <div className="mt-4 text-[12px] font-medium text-[#737d92]">
                  TypeScript · React · Next.js · Node.js · Vercel
                </div>
              </div>

              <div className="mt-5 border-t border-[#253052]/8 pt-3.5">
                <a
                  href="https://github.com/AfnanRafin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="accent-link inline-flex items-center gap-1 text-[12.5px] font-semibold"
                >
                  <span>View @AfnanRafin</span>
                  <span>↗</span>
                </a>
              </div>
            </motion.article>
          </div>
        )}

        {/* Reference Bottom-Right Secondary Pill CTA */}
        <div className="mt-6 flex justify-end">
          <a
            href="https://github.com/AfnanRafin"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card inline-flex items-center gap-1.5 rounded-[10px] px-4 py-2.5 text-[13px] font-semibold text-[#202a48] hover:text-[#5658cf]"
          >
            <span>More Projects on GitHub</span>
            <span>↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
