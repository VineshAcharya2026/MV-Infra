"use client";

import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/data/navigation";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-black/40 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden
      />
      <nav
        className={`fixed right-0 top-0 z-[70] flex h-full w-[300px] flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-black/5 p-4">
          <div className="logo-plate relative h-12 w-40">
            <Image
              src="/logo/mv-infrastructure-logo.jpeg"
              alt="MV Infrastructure Solutions"
              fill
              className="object-contain object-left"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-2xl text-navy"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto py-4">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="block px-6 py-3 font-medium text-navy hover:bg-[var(--surface-muted)] hover:text-gold"
              >
                {item.label}
              </Link>
              {item.children && (
                <ul className="border-l-2 border-gold/30 pl-2">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={onClose}
                        className="block px-6 py-2 text-sm text-graphite hover:text-gold"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
