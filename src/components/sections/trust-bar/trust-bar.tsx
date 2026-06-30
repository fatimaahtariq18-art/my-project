'use client'
import { Marquee } from "@/components/shared";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { StartCounter } from "@/components/shared";
type CounterProps = {
  target: number;
  duration?: number;
};
type TrustBarSectionProps = {
  awards: {
    num:number,
    award:string,
  }[];
clientLogos? : {
    logo:string,
    client:string,
    href:string,
}[];
};

export function TrustBarSection({ awards, clientLogos }: TrustBarSectionProps) {
  return (
    <section className="border-b border-dark-border bg-background pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
          Trusted by leading companies across Australia
        </p>
        <div className="mb-10 flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {awards.map((award) => (
            <div
              key={award.award}
              className="flex text:lg items-center rounded-lg  px-6 md:text-2xl font-medium text-foreground"
            >
              <Counter target={award.num} />
              <h2>{award.award}</h2>
            </div>
          ))}
        </div>
      </div>
      {clientLogos && clientLogos.length > 0 && (
      <Marquee duration={30} className="py-2">
        <div className="flex gap-10">
          {clientLogos.map((l) => (
            <div
  key={l.logo}
  className="flex w-full sm:w-60 h-20 sm:h-24 items-center justify-center px-3"
>
  <Link
    href={l.href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center w-full"
  >
    <Image
      src={l.logo}
      alt={l.client}
      width={200}
      height={200}
      className="w-auto max-w-[140px] sm:max-w-[180px] h-auto object-contain transition-transform duration-300 hover:scale-105"
    />
  </Link>
</div>
          ))}
        </div>
      </Marquee>
      )}
    </section>
  );
}
 function Counter({
  target,
  duration = 2,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = StartCounter(target, duration, setCount);

    return () => controls.stop();
  }, [isInView, target, duration]);

  return (
    <span
      ref={ref}
      className="mr-1 text-lg font-bold md:text-2xl text-primary-foreground"
    >
      {count}
    </span>
  );
}