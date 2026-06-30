import Image from "next/image";
import { Section, Heading, Card, Button } from "@/components/ui";
import { ROUTES } from "@/lib/constants";

const benefits = [
  {
    icon: "/images/engagement/consistent-quality-assurance.svg",
    title: "Consistent Quality Assurance",
    description:
      "Quality is maintained through defined processes, reviews, and testing at every stage, ensuring dependable outcomes and reduced operational risk.",
  },
  {
    icon: "/images/engagement/faster-time -to-market.svg",
    title: "Faster Time to Market",
    description:
      "We streamline development workflows and optimise delivery cycles to help you launch faster while maintaining quality.",
  },
  {
    icon: "/images/engagement/flexible-resource-allocation.svg",
    title: "Future-Ready Solutions",
    description:
      "Our systems are designed to evolve with your business through scalable architecture, integrations, and continuous improvements.",
  },
];

export  function BenefitModelSection() {
  return (
    <Section>

      <div className="mb-14 lg:flex  gap-6 lg:flex-row lg:items-center lg:justify-between">
        <Heading
          eyebrow="Advantages"
          title="Key Benefits of Our Engagement Models"
          align="left"
        />

        <Button href={ROUTES.contact} size="md" className="items-center">
          Discuss Your Needs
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

      <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] items-center">

        <div className="relative mx-auto w-full max-w-[620px]">

  {/* Accent Blocks */}
  <div className="absolute left-0 top-0 h-40 w-40 rounded-3xl bg-accent lg:h-64 lg:w-80" />
  <div className="absolute bottom-0 right-0 h-32 w-32 rounded-3xl bg-accent lg:h-44 lg:w-72" />

  <div className="relative grid grid-cols-2 gap-3 p-3 sm:gap-4 sm:p-4 lg:gap-5 lg:p-6">

    <div className="overflow-hidden rounded-3xl shadow-xl">
      <Image
        src="/images/engagement/eng1.jpg"
        alt=""
        width={500}
        height={600}
        className="h-36 sm:h-48 lg:h-[290px] w-full object-cover"
      />
    </div>

    <div className="overflow-hidden rounded-3xl shadow-xl lg:mt-8">
      <Image
        src="/images/engagement/eng4.jpg"
        alt=""
        width={500}
        height={600}
        className="h-36 sm:h-48 lg:h-[290px] w-full object-cover"
      />
    </div>

    <div className="overflow-hidden rounded-3xl shadow-xl lg:-mt-6">
      <Image
        src="/images/engagement/eng3.jpg"
        alt=""
        width={500}
        height={600}
        className="h-28 sm:h-40 lg:h-[200px] w-full object-cover"
      />
    </div>

    <div className="overflow-hidden rounded-3xl shadow-xl">
      <Image
        src="/images/engagement/eng2.jpg"
        alt=""
        width={500}
        height={600}
        className="h-28 sm:h-40 lg:h-[200px] w-full object-cover"
      />
    </div>


</div>
        </div>
        <div className="space-y-6 mt-5">

          {benefits.map((item) => (
            <Card
              key={item.title}
              className=" bg-transparent p-0 border-0 shadow-none"
            >
              <div className="flex gap-5">

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={34}
                    height={34}
                  />
                </div>

                <div>
                  <h3 className="lg:text-2xl text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-base leading-8 text-muted-foreground">
                    {item.description}
                  </p>
                </div>

              </div>
            </Card>
          ))}
      </div>
      </div>
    </Section>
  );
}