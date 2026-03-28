"use client";

import { FadeIn } from "@/components/motion";

interface SectionHeadingProps {
  title: string;
  description: string;
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <FadeIn direction="up" duration={0.5}>
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
          {title}
        </h1>
        <p className="max-w-3xl text-slate-600">{description}</p>
      </div>
    </FadeIn>
  );
}
