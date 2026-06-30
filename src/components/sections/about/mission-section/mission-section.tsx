import Image from "next/image";
import { Section, Container, Card,Button } from "@/components/ui";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { aboutitem } from "@/types";

type Props = {
  item: aboutitem[];
};

export function MissionSection({ item }: Props) {
  return (
    <Section className="">
      <Container className="space-y-16 bg-dark-surface/10 p-10">
        
        {item.map((i, index) => {
          const isReversed = index % 2 === 1;

          return (
            <div
              key={index}
              className={cn(
                "grid grid-cols-1 lg:grid-cols-2 items-center gap-10"
              )}
            >
              <div
                className={cn(
                  "space-y-4",
                  isReversed ? "lg:order-2" : "lg:order-1"
                )}
              >
                <h3 className="lg:text-3xl text-xl font-bold text-primary-foreground">
                  {i.title}
                </h3>

                <p className="text-foreground/70 leading-relaxed text-sm lg:text-lg">
                  {i.des}
                </p>
                 <Button
                     size="md" variant="outline"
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
          
  
              <Card
                className={cn(
                  "relative overflow-hidden rounded-3xl min-h-[320px]",
                  isReversed ? "lg:order-1" : "lg:order-2"
                )}
              >
                <Image
                  src={i.pic}
                  alt={i.title}
                  fill
                  className="object-cover"
                />
              </Card>
            </div>
          );
        })}

      </Container>
    </Section>
  );
}