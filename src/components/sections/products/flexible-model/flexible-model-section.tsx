import { Container } from "@/components/ui/container";
  import Image from "next/image";
  import { Card } from "@/components/ui";
  import type { EngagementModel } from "@/types";
type flexiblemodeSectionProps = {
  models: EngagementModel[];
};
export function FlexibleModelSection({ models }: flexiblemodeSectionProps) {
  return (
     <Container  className="relative overflow-hidden  bg-gradient-to-b from-muted to-background py-10">
  <div className="mx-auto max-w-3xl text-center">
    <h2 className="text-3xl font-bold text-foreground lg:text-4xl">
      Flexible Engagement Models
      <br />
      to Scale Your Business
    </h2>
    <p className="mt-6 text-lg text-muted-foreground">
      Turn ideas into high-performing software with flexible development,
      staff augmentation, and expert tech consulting solutions.
    </p>
  </div>
 <div className="mt-10 flex flex-col items-center gap-5 md:flex-row md:justify-center xl:gap-8">
  {models.map((eng) => (
    <div key={eng.title} className="w-full xl:max-w-sm">
      <Card className="max-w-sm min-h-[8rem] flex flex-col items-center justify-start p-8 text-center xl:p-10" >
        <div className="relative mb-4 h-20 w-20 md:h-24 md:w-24">
          <Image
            src={eng.icon}
            alt={eng.title}
            fill
            className="object-contain"
          />
        </div>

        <h3 className="text-lg font-semibold md:text-xl">
          {eng.title}
        </h3>
      </Card>
    </div>
  ))}
</div>
  </Container>

  )
}