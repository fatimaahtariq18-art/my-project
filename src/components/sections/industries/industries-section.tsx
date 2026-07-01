"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { RotatingText, ScrollReveal } from "@/components/shared";
import { ROUTES } from "@/lib/constants";
type IndustriesSectionProps = {
  industries: string[];
};

export function IndustriesSection({ industries }: IndustriesSectionProps) {
  return (
    <section id="industries" className="relative overflow-hidden  bg-[url('/images/logo/background.avif')]  py-20 text-black md:py-28">
      <div className="absolute inset-0  bg-white/20" />
      <Container className="relative mx-auto max-w-6xl text-center z-10">
        <ScrollReveal>
          <div className="text-3xl font-bold md:text-4xl lg:text-5xl xl:text-6xl">
            <p>We partner with brands in{" "}</p>
            <h1 className="md:pt-10 text-accent"><RotatingText items={industries}/></h1>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.5} className="mt-10">
          <Button href={ROUTES.contact}  size="lg" className="group">
            Start Partnership
      <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  className="h-5 w-5 md:h-6 md:w-6 group-hover:rotate-45 ml-1 transition-transform duration-300"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M9 15L15 9" />
  <path d="M9 9h6v6" />
</svg>
          </Button>
        </ScrollReveal>
      </Container>
    </section>
  );
}
