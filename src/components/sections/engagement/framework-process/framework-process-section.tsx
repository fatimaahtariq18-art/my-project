
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Section, Heading, Card } from "@/components/ui";
import { steps} from "@/content/enagement-models";
type Step = {
  title: string;
  description: string;
  icon: string;
};

export function ProcessSection() {
  return (
    <Section>
      <Heading
        eyebrow="Collaboration Framework"
        title="Results, Not Noise"
        className="mb-16"
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-10 relative">

        {steps.map((step, index) => {
          const isTop = index % 2 === 0;
          const isBottom = !isTop;

          return (
            <div
              key={step.title}
              className="relative flex flex-col items-center text-center"
            >
         
              {isTop && (
                <Card className="mb-6 max-w-[240px] text-center shadow-none">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs text-foreground/70">
                    {step.description}
                  </p>
                </Card>
              )}

              {/* Circle Icon */}
              <div className="relative z-10 flex h-44 w-44 items-center justify-center rounded-full">
                <Image
                  src={step.icon}
                  alt={step.title}
                  width={200}
                  height={200}
                  className="opacity-90"
                />
              </div>

              {isBottom && (
                <Card className="mt-6 max-w-[240px] text-center shadow-none">
                  <h3 className="text-sm lg:text-lg font-semibold uppercase tracking-wider text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs lg:text-sm text-foreground/70">
                    {step.description}
                  </p>
                </Card>
              )}
            </div>
          );
        })}

      </div>
    </Section>
  );
}