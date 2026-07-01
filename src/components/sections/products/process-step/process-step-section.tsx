import Image from "next/image";
import { cn } from "@/lib/utils";
import { Section, Heading, Button, Card } from "@/components/ui";
import { ROUTES } from "@/lib/constants";

export interface ProcessStep {
  step: number;
  title: string;
  icon: string;
  points: string[];
}

interface ProcessStepSectionProps {
  process: ProcessStep[];
}

export function ProcessStepSection({
  process,
}: ProcessStepSectionProps) {
  return (
    <Section className="relative overflow-hidden bg-white py-12">
      {/* HEADER */}
      <div className="relative z-10 mb-20 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <Heading
          eyebrow="Results Roadmap"
          title="Focusing on Impact, Beyond Deliverables"
          align="left"
        />

        <Button
          size="md"
          href={ROUTES.contact}
          className="group"
        >
          Try It Now

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="ml-1 h-5 w-5 transition-transform duration-300 group-hover:rotate-45 md:h-6 md:w-6"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M9 15L15 9" />
            <path d="M9 9h6v6" />
          </svg>
        </Button>
      </div>

      {/* WRAPPER */}
      <div className="relative mx-auto max-w-6xl px-4 xl:px-0">

        {/* SVG CONNECTORS */}
        <svg
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block lg:block"
          viewBox="0 0 1000 1150"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="5"
              refY="5"
              markerWidth="7"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0 1 L10 5 L0 9 Z" fill="#f27d38" />
            </marker>
          </defs>

          <path
            d="M450,120 L735,120 Q750,120 750,135 L750,240"
            stroke="#f27d38"
            strokeWidth="2"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />

          <path
            d="M550,430 L265,430 Q250,430 250,445 L250,500"
            stroke="#f27d38"
            strokeWidth="2"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />

          <path
            d="M450,740 L735,740 Q750,740 750,755 L750,790"
            stroke="#f27d38"
            strokeWidth="2"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
        </svg>

        {/* STEPS */}
        <div className="relative z-10 flex flex-col">
          {process.slice(0, 4).map((step, index) => {
            const isAccent = step.step === 1 || step.step === 4;

            return (
              <div
                key={step.step}
                className={cn(
                  "flex items-center",
                  index % 2 === 0 ? "justify-start" : "justify-end",
                  index === 0 ? "mt-0" : "mt-5 lg:-mt-12"
                )}
              >
                <div className="w-full max-w-[27rem]">
                  <Card
                    className={cn(
                      "border shadow-sm",
                      isAccent
                        ? "border-accent/10 bg-accent/10"
                        : "border-muted bg-muted/60"
                    )}
                  >
                    <div className="flex items-start gap-3 p-2">

                      {/* STEP BADGE */}
                      <div
                        className={cn(
                          "flex h-[160px] w-12 shrink-0 items-center justify-center rounded-full",
                          isAccent ? "bg-accent" : "bg-dark"
                        )}
                      >
                        <span className="[writing-mode:vertical-lr] text-sm font-extrabold tracking-widest text-white">
                          Step {step.step}
                        </span>
                      </div>

                      {/* CONTENT */}
                      <div className="flex-1">

                        {/* HEADER */}
                        <div className="mb-2 flex items-center gap-2">
                          <div
                            className={cn(
                              "flex h-12 w-12 items-center justify-center rounded-full",
                              isAccent
                                ? "bg-accent/30"
                                : "bg-dark/10"
                            )}
                          >
                            <Image
                              src={step.icon}
                              alt={step.title}
                              width={30}
                              height={30}
                            />
                          </div>

                          <h3 className="text-lg font-bold leading-snug tracking-tight text-primary-foreground">
                            {step.title}
                          </h3>
                        </div>

                        {/* POINTS */}
                        <ul className="space-y-1.5">
                          {step.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-4 text-sm"
                            >
                              <span
                                className={cn(
                                  "mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full",
                                  isAccent
                                    ? "bg-accent"
                                    : "bg-dark"
                                )}
                              />

                              <span className="leading-snug text-foreground/80 text-xs lg:text-sm">
                                {point}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}