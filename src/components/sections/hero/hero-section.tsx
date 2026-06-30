

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ScrollReveal,RotatingText } from "@/components/shared";


type HeroSectionProps = {
  eyebrow: string;
  title: string[];
  description: string;
  cta: { label: string; href: string };
};

export function HeroSection({
  eyebrow,
  title,
  description,
  cta,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-dark m-7 pb-8 pt-16 text-white rounded md:pb-12 md:pt-24">
      
      {/* Background patterns */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 3px, transparent 3px), linear-gradient(90deg, rgba(255,255,255,0.5) 3px, transparent 3px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute -right-32 -top-32 h-96 w-96 animate-pulse-glow rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 animate-pulse-glow rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <Container className="relative">
        
        <ScrollReveal>
          <p className="mb-4 text-lg font-semibold uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1 className="max-w-3xl text-4xl font-bold text-white md:text-5xl lg:text-6xl xl:text-7xl ">
            <RotatingText items={title} interval={4000}/>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
            {description}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="mt-10 group">
            <Button href={cta.href} size="lg">
              {cta.label}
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
          </div>
        </ScrollReveal>

      </Container>
    </section>
  );
}