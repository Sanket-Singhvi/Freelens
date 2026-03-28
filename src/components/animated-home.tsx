"use client";

import {
  FadeIn,
  AnimatedCounter,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion";

interface StatProps {
  label: string;
  value: string;
}

export function AnimatedHero({ children }: { children: React.ReactNode }) {
  return (
    <FadeIn direction="up" duration={0.6}>
      {children}
    </FadeIn>
  );
}

export function AnimatedStats({ stats }: { stats: StatProps[] }) {
  return (
    <StaggerContainer
      className="grid grid-cols-2 gap-3 rounded-2xl border border-sky-100 bg-sky-50 p-4 text-sm"
      stagger={0.12}
    >
      {stats.map((stat) => (
        <StaggerItem key={stat.label}>
          <div className="rounded-xl border border-sky-100 bg-white p-3">
            <p className="text-xs text-slate-500">{stat.label}</p>
            <p className="mt-1 text-lg font-semibold text-sky-700">
              <AnimatedCounter value={stat.value} />
            </p>
          </div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

export function AnimatedRoleCards({ children }: { children: React.ReactNode }) {
  return (
    <StaggerContainer className="grid gap-5 md:grid-cols-2" stagger={0.15}>
      {children}
    </StaggerContainer>
  );
}

export function AnimatedRoleCardItem({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StaggerItem>{children}</StaggerItem>;
}

export function AnimatedQuickAccess({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FadeIn direction="up" delay={0.1} duration={0.5}>
      {children}
    </FadeIn>
  );
}
