"use client";

import {
  motion,
  useInView,
  animate,
  useMotionValue,
  type Variants,
} from "motion/react";
import React, { useRef, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Fade-in on scroll (uses IntersectionObserver via useInView)        */
/* ------------------------------------------------------------------ */

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  once?: boolean;
}

const directionOffset = {
  up: { y: 24 },
  down: { y: -24 },
  left: { x: 24 },
  right: { x: -24 },
  none: {},
} as const;

export function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 0.5,
  once = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...directionOffset[direction] }}
      animate={
        inView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...directionOffset[direction] }
      }
      transition={{ duration, delay, ease: [0.25, 0.4, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Staggered children container                                       */
/* ------------------------------------------------------------------ */

interface StaggerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  once?: boolean;
}

const containerVariants: Variants = {
  hidden: {},
  visible: (stagger: number) => ({
    transition: { staggerChildren: stagger },
  }),
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.4, 0.25, 1] },
  },
};

export function StaggerContainer({
  children,
  className,
  stagger = 0.08,
  once = true,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      custom={stagger}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Animated counter (counts up from 0)                                */
/* ------------------------------------------------------------------ */

interface CounterProps {
  value: string;
  className?: string;
}

export function AnimatedCounter({ value, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  // Extract numeric part and suffix (e.g. "4.8k" -> 4.8, "k")
  const match = value.match(/^([\d.]+)(.*)$/);
  const numericValue = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : value;

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    >
      {inView ? <CountUp target={numericValue} suffix={suffix} /> : "0"}
    </motion.span>
  );
}

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const isDecimal = target % 1 !== 0;

  return (
    <motion.span>
      <motion.span initial={{ opacity: 1 }} animate={{ opacity: 1 }}>
        <InnerCount target={target} isDecimal={isDecimal} />
        {suffix}
      </motion.span>
    </motion.span>
  );
}

function InnerCount({
  target,
  isDecimal,
}: {
  target: number;
  isDecimal: boolean;
}) {
  const motionVal = useMotionValue(0);
  const [display, setDisplay] = React.useState("0");

  React.useEffect(() => {
    const controls = animate(motionVal, target, {
      duration: 1.4,
      ease: [0.25, 0.4, 0.25, 1],
      onUpdate: (v: number) => {
        setDisplay(isDecimal ? v.toFixed(1) : Math.round(v).toString());
      },
    });
    return () => controls.stop();
  }, [motionVal, target, isDecimal]);

  return <>{display}</>;
}

/* ------------------------------------------------------------------ */
/*  Scale on tap (for buttons)                                         */
/* ------------------------------------------------------------------ */

interface ScaleTapProps {
  children: ReactNode;
  className?: string;
}

export function ScaleTap({ children, className }: ScaleTapProps) {
  return (
    <motion.div
      className={className}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.div>
  );
}
