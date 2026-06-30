
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Section, Heading, Card } from "@/components/ui";

type Step = {
  title: string;
  description: string;
  icon: string;
};

const steps: Step[] = [
  {
    title: "Discovery & Agreement",
    description:
      "We understand needs, finalize requirements, and align on project terms.",
    icon: "/images/engagement/DISCOVERY & AGREEMENT.svg",
  },
  {
    title: "Strategy & Preparation",
    description:
      "We map out the project plan and assemble the right team to execute it.",
    icon: "/images/engagement/Strategy & Preparation.svg",
  },
  {
    title: "Development & Building",
    description:
      "We build your solution using best practices and cutting-edge technology.",
    icon: "/images/engagement/Development & Building.svg",
  },
  {
    title: "Testing & Deployment",
    description:
      "We rigorously test for quality and seamlessly integrate into your environment.",
    icon: "/images/engagement/Testing & Deployment.svg",
  },
  {
    title: "Launch & Support",
    description:
      "We go live and provide ongoing maintenance to keep everything running smoothly.",
    icon: "/images/engagement/Launch & Support.svg",
  },
];

export function ProcessSection() {
  return (
    <Section>
      <Heading
        eyebrow="Collaboration Framework"
        title="Results, Not Noise"
        className="mb-16"
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 relative">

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