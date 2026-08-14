"use client";

import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CounterProps = {
  end: number;
  suffix?: string;
  label: string;
};

export function Counter({ end, suffix = "", label }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setAnimate(true), 200);
    return () => window.clearTimeout(timer);
  }, []);

  const shouldAnimate = inView || animate;

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-3xl font-bold text-white md:text-4xl">
        {shouldAnimate ? (
          <CountUp end={end} duration={2} suffix={suffix} />
        ) : (
          `${end}${suffix}`
        )}
      </div>
      <p className="mt-1.5 text-xs text-white/80 md:text-sm">{label}</p>
    </div>
  );
}
