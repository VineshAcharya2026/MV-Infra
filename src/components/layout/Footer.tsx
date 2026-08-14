import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { footerLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="gradient-brand text-white">
      <div className="container-main py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="logo-plate relative mb-5 inline-block h-20 w-56">
              <Image
                src="/logo/mv-infrastructure-logo.jpeg"
                alt={company.name}
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              {company.tagline}
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold tracking-wide">
              Contact
            </h3>
            <address className="space-y-2 text-sm not-italic leading-relaxed text-white/70">
              <p>{company.contact.address}</p>
              <p>
                <a href={`tel:${company.contact.phone}`} className="hover:text-gold">
                  {company.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="hover:text-gold"
                >
                  {company.contact.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-center text-sm text-white/50">
          <p>
            {company.legalName} &copy; {new Date().getFullYear()}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
