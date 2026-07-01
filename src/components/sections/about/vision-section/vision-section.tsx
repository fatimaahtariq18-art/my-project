import Image from "next/image";
import { Section, Card,Button, Heading } from "@/components/ui";
import { ROUTES } from "@/lib/constants";
import { aboutvision } from "@/types";
import { siteConfig } from "@/config/site.config";
type Props = {
  item: aboutvision[];
};

export function VisionSection({ item }: Props) {
  return (
    <Section>
  <div className="mb-12 flex flex-col items-center gap-6 lg:flex-row lg:items-end lg:justify-between">
  <Heading
    eyebrow="What Drives Us"
    title="Values Powering Our Vision"
    align="left"
    className="mb-0"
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:pl-20 lg:pr-20 mb-12">
          {item.map((p)=>(
       <Card key={p.title} className="overflow-hidden rounded-2xl bg-muted/20 border border-dark/20 p-6 transition hover:shadow-xl">
         <div className="mb-2 relative flex items-center justify-center rounded-full h-12 w-12 bg-muted group-hover:border group-hover:border-accent-hover">
           <Image
           src={p.pic}
           alt={p.title}
           height={30}
           width={30}
           />
         </div>
         <h3 className="text-lg font-semibold text-dark">
           {p.title}
         </h3>
         <p className="mt-2 text-sm text-foreground">
             {p.des}
         </p>
       </Card>
          ))}
     </div>
     <div className="flex gap-4 justify-center">
        <Image
        src={siteConfig.logo}
        alt={siteConfig.name}
        height={100}
        width={100}
        />
         <a
    href={siteConfig.instagram}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 px-5 py-2 text-sm font-medium text-white transition hover:opacity-90"
  >
    Instagram
  </a>

  <a
    href={siteConfig.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    className=" bg-[#0A66C2] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#004182]"
  >
    LinkedIn
  </a>
        </div>
    </Section>
  );
}