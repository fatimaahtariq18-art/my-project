"use client";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/shared";
import { ROUTES } from "@/lib/constants";
import Link from "next/link";

type CtaBannerSectionProps = {
  title: string;
  buttonLabel: string;
  buttonHref: string;
};

export function CtaBannerSection({
  title,
}: CtaBannerSectionProps) {
  return (
      <Container className="relative" size="narrow">
       <ScrollReveal className="cursor-pointer hover:scale-110 transition-transform duration-300 mx-auto max-w-3xl overflow-hidden py-10 md:py-16">
  <div className="flex flex-col items-center justify-center gap-4 text-primary-foreground sm:flex-row">
    <Link
      href={ROUTES.contact}
      className="group text-center text-2xl font-bold tracking-tight md:text-5xl lg:text-6xl"
    >
      {title}
    </Link>
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  className="h-10 w-10 md:h-14 md:w-14 group-hover:rotate-45"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M9 15L15 9" />
  <path d="M9 9h6v6" />
</svg>
  </div>
</ScrollReveal>
      </Container>
  );
}
