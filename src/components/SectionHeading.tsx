"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <h2 className="mb-4 text-[clamp(34px,3.8vw,50px)] font-bold leading-[1.1] tracking-[-0.028em] text-[#111a35]">
        {title}
      </h2>
      <p className="mb-[38px] max-w-[720px] text-[15px] font-medium leading-[1.65] text-[#687187]">
        {subtitle}
      </p>
    </motion.div>
  );
}
