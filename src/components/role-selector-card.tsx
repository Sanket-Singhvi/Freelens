"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CameraHoverOverlay } from "@/components/camera-hover-overlay";

interface RoleSelectorCardProps {
  title: string;
  description: string;
  href: string;
  cta: string;
}

export function RoleSelectorCard({
  title,
  description,
  href,
  cta,
}: RoleSelectorCardProps) {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-2xl border border-sky-200 bg-white p-6 shadow-md"
      whileHover={{
        y: -4,
        boxShadow:
          "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative z-10">
        <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
        <p className="mt-3 text-sm text-slate-600">{description}</p>
        <Link
          href={href}
          className="mt-6 inline-flex rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white transition group-hover:bg-sky-700"
        >
          {cta}
        </Link>
      </div>
      <CameraHoverOverlay />
    </motion.article>
  );
}
