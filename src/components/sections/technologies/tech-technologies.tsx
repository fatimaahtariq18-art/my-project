import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Marquee, ScrollReveal } from "@/components/shared";
import Image from "next/image";

type TechPartnersSectionProps = {
  partners: string[];
};

export function TechTechnologies({ partners }: TechPartnersSectionProps) {
  return (
    <Section>
      <ScrollReveal>
        <Heading
          eyebrow="Technologies We Master"
          title="Our Tech Stack"
          align="center"
          className="mb-12"
        />
      </ScrollReveal>

      <Marquee duration={20} reverse>
       <div className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-6">
  {partners.map((partner) => (
    <div
      key={partner}
      className="relative flex items-center justify-center w-20 h-12 sm:w-28 sm:h-16 md:w-32 md:h-20"
    >
      <Image
        src={partner}
        alt="technology"
        fill
        className="object-contain p-1"
      />
    </div>
  ))}
</div>
      </Marquee>
    </Section>
  );
}
