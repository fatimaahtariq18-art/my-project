  import Image from "next/image";
  import { Card,Section,Heading,Button } from "@/components/ui";
import type { Features } from "@/types/content";
import { ROUTES } from "@/lib/constants";
type LeaderTrustSectionProps = {
  features: Features[];
};
export function LeaderTrustSection({ features }: LeaderTrustSectionProps ) {
  return (
 <Section className="overflow-hidden bg-gradient-to-r from-background via-dark-surface/10 to-background ">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:px-0 px-4">
  
  <Heading
    eyebrow="WHY US"
    title="Why real estate leaders trust our custom PropTech solutions"
    align="left"
    className="max-w-3xl "
  />

  <Button
    variant="outline"
    size="lg"
    className="group cursor-pointer "
    href={ROUTES.contact}
  >
    Get In Touch

    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="ml-1 h-5 w-5 md:h-6 md:w-6 "
    >
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  </Button>

</div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6 text-foreground">
        {features.map((feature) => (
          <Card
            key={feature.title}
          
            className="rounded-xl border p-5 lg:p-10"
          >
            <div className="mb-6">
              <Image
                src={feature.icon}
                alt={feature.title}
                width={56}
                height={56}
                className="h-10 w-10 lg:h-14 lg:w-14"
              />
            </div>

            <h3 className="text-lg font-bold leading-snug lg:text-2xl">
              {feature.title}
            </h3>
          </Card>
        ))}
      </div>
    </Section>
  )
}