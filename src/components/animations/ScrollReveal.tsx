"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { slideFromBottom, flipY, fadeIn, viewportOnce } from "@/lib/animations";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "slide" | "fade" | "flipLeft" | "flipRight";
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  variant = "slide",
}: ScrollRevealProps) {
  const reduced = useReducedMotion();

  const variants =
    variant === "fade"
      ? fadeIn
      : variant === "flipLeft"
        ? flipY("left")
        : variant === "flipRight"
          ? flipY("right")
          : slideFromBottom;

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      custom={delay}
      variants={variants}
      style={variant.includes("flip") ? { perspective: 1000 } : undefined}
    >
      {children}
    </motion.div>
  );
}
