import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "dark" | "gold" | "white";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

const variants = {
  primary:
    "bg-navy text-white hover:bg-blue border border-navy hover:border-blue shadow-sm hover:shadow-md",
  outline:
    "bg-transparent text-navy border border-navy/30 hover:border-navy hover:bg-navy hover:text-white",
  dark: "bg-graphite text-white hover:bg-navy shadow-sm",
  gold: "bg-gold text-navy hover:bg-[#c49512] font-semibold shadow-sm hover:shadow-md",
  white:
    "bg-transparent text-white border border-white/60 hover:bg-white hover:text-navy",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
