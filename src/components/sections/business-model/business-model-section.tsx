"use client";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Carousel, CarouselSlide, ScrollReveal } from "@/components/shared";
import { ROUTES } from "@/lib/constants";
import type { BusinessSegment } from "@/types";


type BusinessModelSectionProps = {
  segments: BusinessSegment[];
};

export function BusinessModelSection({ segments }: BusinessModelSectionProps) {
  return (
    <Section background="default">
      <ScrollReveal>
        <Heading
          eyebrow="Business Model"
          title="Strategic Partner for Global Growth"
          align="center"
          className="mb-12"
        />
      </ScrollReveal>

      {/* Desktop grid */}
      <div className="hidden gap-6 md:grid md:grid-cols-3">
        {segments.map((segment, i) => (
          <ScrollReveal key={segment.title} delay={i * 0.1}>
            <div className="group h-full rounded-2xl border border-border bg-background p-8 transition-all duration-500 hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/10">
              <h3 className="text-xl font-bold">{segment.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground">
                {segment.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Mobile carousel */}
      <div className="md:hidden">
        <Carousel autoplay autoplayDelay={4000} loop showDots>
          {segments.map((segment) => (
            <CarouselSlide key={segment.title}>
              <div className="rounded-2xl border border-border bg-surface p-8">
                <h3 className="text-xl font-bold">{segment.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-foreground">
                  {segment.description}
                </p>
              </div>
            </CarouselSlide>
          ))}
        </Carousel>
      </div>

      <ScrollReveal className="mt-10 text-center group">
        <Button href={ROUTES.contact} variant="primary">
          Let&apos;s Discuss Your Need
         <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  className="h-5 w-5 md:h-6 md:w-6 group-hover:rotate-45 ml-1 transition-transform duration-300 transition-transform duration-300"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M9 15L15 9" />
  <path d="M9 9h6v6" />
</svg>
        </Button>
      </ScrollReveal>
    </Section>
  );
}
