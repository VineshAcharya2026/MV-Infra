"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, type NavItem } from "@/data/navigation";
import { MobileNav } from "./MobileNav";

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const isActive =
    item.href === "/"
      ? pathname === "/"
      : pathname.startsWith(item.href.split("#")[0]);

  if (item.children) {
    return (
      <li className="group relative">
        <Link
          href={item.href}
          className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${
            isActive
              ? "text-gold"
              : "text-navy hover:text-gold"
          }`}
        >
          {item.label}
          <span className="text-xs opacity-60">▾</span>
        </Link>
        <ul className="invisible absolute left-0 top-full z-50 min-w-[220px] translate-y-2 opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
          <li className="overflow-hidden rounded-lg border border-black/5 bg-white py-2 shadow-lg">
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className="block px-4 py-2.5 text-sm text-graphite transition hover:bg-[var(--surface-muted)] hover:text-navy"
              >
                {child.label}
              </Link>
            ))}
          </li>
        </ul>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={item.href}
        className={`relative block px-3 py-2 text-sm font-medium transition-colors ${
          isActive
            ? "text-gold after:absolute after:bottom-0 after:left-3 after:right-3 after:h-px after:bg-gold"
            : "text-navy hover:text-gold"
        }`}
      >
        {item.label}
      </Link>
    </li>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b border-black/5 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="container-main flex h-[var(--header-height)] items-center justify-between md:h-[var(--header-height-md)]">
          <Link
            href="/"
            className="logo-plate relative block h-14 w-48 shrink-0 md:h-[72px] md:w-60"
          >
            <Image
              src="/logo/mv-infrastructure-logo.jpeg"
              alt="MV Infrastructure Solutions"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>

          <nav className="hidden lg:block">
            <ul className="flex items-center">
              {navigation.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="flex flex-col gap-1.5 p-2 lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span className="block h-0.5 w-6 bg-navy" />
            <span className="block h-0.5 w-6 bg-navy" />
            <span className="block h-0.5 w-6 bg-navy" />
          </button>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
