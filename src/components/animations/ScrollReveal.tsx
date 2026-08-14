"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";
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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 150);
    return () => window.clearTimeout(timer);
  }, []);

  const variants =
    variant === "fade"
      ? fadeIn
      : variant === "flipLeft"
        ? flipY("left")
        : variant === "flipRight"
          ? flipY("right")
          : slideFromBottom;

  if (reduced || visible) {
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
