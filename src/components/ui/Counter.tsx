"use client";

import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";

type CounterProps = {
  end: number;
  suffix?: string;
  label: string;
};

export function Counter({ end, suffix = "", label }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl font-bold text-white md:text-5xl">
        {inView ? (
          <CountUp end={end} duration={2.5} suffix={suffix} />
        ) : (
          `0${suffix}`
        )}
      </div>
      <p className="mt-2 text-sm text-white/80">{label}</p>
    </div>
  );
}
