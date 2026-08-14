import Link from "next/link";
import { clienteleNames } from "@/data/faq";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ClienteleSection() {
  return (
    <section className="section-home section-muted">
      <div className="container-main">
        <SectionTitle
          align="center"
          className="mx-auto"
          title={
            <>
              Our Esteemed{" "}
              <span className="font-bold underline-gold">Clientele</span>
            </>
          }
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {clienteleNames.map((name) => (
            <div
              key={name}
              className="card-elegant flex h-14 items-center justify-center px-2 text-center"
            >
              <span className="text-[11px] font-medium leading-tight text-graphite/70">
                {name}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center">
          <Link
            href="/clientele"
            className="text-sm font-medium text-blue underline-offset-4 hover:underline"
          >
            View more clientele →
          </Link>
        </p>
      </div>
    </section>
  );
}

export function ClienteleGrid() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {clienteleNames.map((name) => (
        <div
          key={name}
          className="card-elegant flex h-24 items-center justify-center p-4"
        >
          <span className="text-center text-sm font-medium text-graphite/70">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}
