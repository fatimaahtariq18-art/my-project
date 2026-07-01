import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { ScrollReveal } from "@/components/shared";
import type { Customerneeds } from "@/types";

type CustomerOutcomeSectionProps = {
  outcomes: Customerneeds[];
};

export function CustomerOutcomeSection({ outcomes }: CustomerOutcomeSectionProps) {
  return (
    <Section>
      <Heading
        eyebrow="Customer Needs"
        title="Solutions Aligned To Outcomes"
        align="center"
        className="mb-5"
      />

   
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {outcomes.map((outcome, index) => (
          
                      
          <ScrollReveal 
          key={outcome.title} delay={index * 0.1}>
           
            <div className="group h-full rounded-2xl border-t border-r border-border bg-background p-6 md:p-8 transition-all duration-500 ">
       <div className="mb-4 flex items-center gap-3">
  <Image
    src={outcome.icon}
    alt={outcome.title}
    height={30}
    width={30}
    className="object-contain"
  />

  <h3 className="text-xl md:text-2xl font-bold text-primary-foreground">
    {outcome.title}
  </h3>
</div>  
              <p className="mt-3 text-base leading-relaxed text-foreground/80">
                {outcome.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
