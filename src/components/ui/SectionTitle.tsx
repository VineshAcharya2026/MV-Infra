import { ReactNode } from "react";

type SectionTitleProps = {
  subtitle?: string;
  title: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionTitle({
  subtitle,
  title,
  align = "left",
  light = false,
  className = "",
}: SectionTitleProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`mb-10 max-w-3xl ${alignClass} ${className}`}>
      {subtitle && (
        <p
          className={`mb-3 text-xs font-medium uppercase tracking-[0.2em] ${
            light ? "text-white/60" : "text-blue"
          }`}
        >
          {subtitle}
        </p>
      )}
      <h2
        className={`font-display text-2xl font-semibold leading-tight md:text-3xl lg:text-4xl ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-px w-20 bg-gold ${align === "center" ? "mx-auto" : ""}`}
      />
    </div>
  );
}
