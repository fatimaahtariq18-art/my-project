
import { Section, Container } from "@/components/ui";
import { Heading } from "@/components/ui/heading";
import { Service } from "@/types";
 type ProcessTimelineSectionProps={
      step: Service["steps"],
      title:string
 };
export function ProcessTimelineSection({step,title}:ProcessTimelineSectionProps) {
  return (
    <Section className="bg-dark py-20">
      <Container>
        <Heading
        dark
          title={`Our ${title} Process`}
          align="center"
          className="mb-16
          
           text-white"
        />

        <div className="relative">
          <div className="grid grid-cols-1 lg:gap-4 grid-cols-2 lg:grid-cols-3  relative">

            <div className="hidden xl:block absolute left-0 right-0 top-1/2 border-t border-dashed border-border opacity-60" />

            {step.map((s) => (
              <div className="relative" key={s.number}>
                <div className="rounded-2xl p-4 md:p-5 lg:p-6 xl:p-8 backdrop-blur-md transition-all duration-300 min-h-[260px] xl:min-h-[300px]">

                  <div className="flex items-center gap-4 mb-5">
                    <div className="flex h-10 w-10 lg:h-14 lg:w-14 items-center justify-center rounded-full border border-border/50 text-sm lg:text-lg font-semibold text-white transition">
                      {s.number}
                    </div>

                    <h3 className="text-lg font-semibold text-white lg:text-xl">
                      {s.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-white/70 lg:text-base">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </Section>
  );
}
type ProcessCardProps = {
  step: {
    number: string;
    title: string;
    description: string;
  };
};

function ProcessCard({ step }: ProcessCardProps) {
  return (
    <div className="relative">

      {/* Card */}
      <div className="rounded-2xl  p-6 backdrop-blur-md transition-all duration-300">

        {/* Number + Title */}
        <div className="flex items-center gap-4 mb-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border/50 text-lg font-semibold text-white  transition">
            {step.number}
          </div>

          <h3 className="text-lg font-semibold text-white">
            {step.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-white/70">
          {step.description}
        </p>
      </div>
    </div>
  );
}