import { notFound } from "next/navigation";
import Image from "next/image";
import { PageHeader } from "@/components/layout";
import { Section,Button,Container,Heading } from "@/components/ui";
import { getHomepageContent } from "@/content/home";
import {getAllServiceSlugs,getServiceBySlug,items} from "@/content/services";
import { ROUTES } from "@/lib/constants";
import { CtaBannerSection,TestimonialsSection,QuestionAnswerSection} from "@/components/sections";
import {ServicePageGridSection,ProcessTimelineSection} from "@/components/sections/services-section";
type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};
export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) return {};
return {
    title: service.title,
    description: service.shortDescription,
    path: ROUTES.service(slug),
  };
}
export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }
  const content = getHomepageContent();
  return (
      
    <>
      <PageHeader
      video={service.vid}
        title={service.title}
        description={service.shortDescription}
      />

      <Section>
        <Heading
                eyebrow="Core Services"
                title="Full Cycle Services"
                align="center"
                className="mb-12"
              />
  <div className="mx-auto max-w-3xl">
    <div className="flex-1">
      <p className="text-base leading-relaxed text-foreground sm:text-lg">
        {service.description}
      </p>

      <div className="mt-8 sm:mt-10">
        <h2 className="text-lg font-semibold sm:text-xl">
          What we deliver
        </h2>

        <ul className="mt-4 space-y-3">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-primary-foreground before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-accent before:content-['']"
            >
              {feature}
            </li>
          ))}
        </ul>
       <div className="mt-10 grid gap-3 grid-cols-2 lg:grid-cols-4">
  {service.tech.map((tech) => (
    <div
      key={tech.name}
      className="flex items-center gap-2 hover:scale-102 shadow-sm border border-primary px-3 py-2 text-lg"
    >
      <div className="h-8 w-8 md:h-10 md:w-10">
    <Image
      src={tech.icon}
      alt={tech.name}
      width={48}
      height={48}
      className="h-full w-full object-contain"
    />
  </div>
      <span className="truncate text-sm">{tech.name}</span>
    </div>
  ))}
</div>
      </div>

      <div className="mt-8 sm:mt-10 group">
        <Button href={ROUTES.contact}>
          Discuss This Service
          <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  className="h-5 w-5 md:h-6 md:w-6 group-hover:rotate-45 ml-1"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M9 15L15 9" />
  <path d="M9 9h6v6" />
</svg>
        </Button>
      </div>
    </div>
  </div>
</Section>
   <Section>
    <div className=" grid grid-cols md:grid-cols-3 flex  gap-10 cursor-pointer">
    {items.map((i,index) => (
  <Container
    key={i.des}
    className="relative h-[300px] bg-cover bg-center rounded-2xl transform hover:scale-105 duration-500 overflow-hidden"
    style={{ backgroundImage: `url(${i.img})` }}
  >
    <div className="absolute inset-0 bg-black/30" />
    <span className="absolute bottom-4 left-4 text-white z-10 text-lg lg:text-xl">
      {i.des}
    </span>
  </Container>
))}
    </div>
   </Section>
   <ServicePageGridSection/>
   <ProcessTimelineSection step={service.steps} title={service.title}/>
 <TestimonialsSection testimonials={content.testimonials} />
 <QuestionAnswerSection questions={service.question}/>
   <CtaBannerSection {...content.cta} />
    </>
    
  );
}
