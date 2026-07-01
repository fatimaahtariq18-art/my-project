import { Card, Button,Section } from "@/components/ui";
import { ROUTES } from "@/lib/constants";
import Image from "next/image";
export function ServicePageGridSection() {
  return (
    <Section>
    <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_520px] lg:items-start">
      <div className="grid gap-6">

        <div className="grid gap-6 lg:grid-cols-2 xl:gap-8">

          <Card className="rounded-3xl border border-border bg-muted/40 p-8 shadow-sm  transition">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border">
  <Image
    src="/images/services/end-to-end.svg"
    alt="Img"
    width={30}
    height={30}
    className="object-contain"
  />
</div>
            <h3 className="mt-4 text-2xl font-semibold">End-to-End Expertise</h3>
            <p className="mt-2 text-sm lg:text-lg text-foreground/80">
             From strategy to deployment, we handle the full custom software development lifecycle—ensuring smooth integration and measurable business outcomes.
            </p>
        
          </Card>

          <Card className="rounded-3xl border border-border bg-muted/40 p-8 shadow-sm  transition">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-full border">
  <Image
    src="/images/services/scalable-solutions.svg"
    alt="Img"
    width={30}
    height={30}
    className="object-contain"
  />
</div>
            <h3 className="mt-4 text-2xl font-semibold">Scalable Solutions</h3>
            <p className="mt-2 text-sm lg:text-lg text-foreground/80">
            We don't believe in one-size-fits-all. Our scalable software architecture is tailored to your workflows and engineered to grow alongside your business.
            </p>
          </Card>

        </div>

        <Card className="rounded-3xl border border-border bg-muted/40 p-5 shadow-sm  transition">
           <div className="relative flex h-12 w-12 items-center justify-center rounded-full border">
  <Image
    src="/images/services/agile-tansparent.svg"
    alt="Img"
    width={30}
    height={30}
    className="object-contain"
  />
</div>
          <h3 className="mt-4 text-2xl font-semibold">Agile & Transparent Process</h3>
          <p className="mt-2   text-sm lg:text-lg text-foreground/80">
         From strategy to deployment, we handle the full lifecycle of digital solutions—ensuring seamless integration, scalability, and measurable business outcomes, with continuous collaboration, clear communication, and predictable delivery timelines.
          </p>
        </Card>

      </div>

      {/* RIGHT SIDE */}
      <Card className="w-full bg-dark p-10 text-white shadow-2xl">

        <div className="flex h-full flex-col justify-between">

   <div className="relative flex h-14 w-14 items-center justify-center rounded-full border">
  <Image
    src="/images/services/quality-security.svg"
    alt="Img"
    width={30}
    height={30}
    className="object-contain"
  />
</div>
            

            <h3 className="mt-8 text-3xl font-semibold">
              Quality & Security First
            </h3>

            <p className="mt-6 lg:text-lg text-sm text-white/90">
             We embed rigorous QA testing, performance checks, and strict security standards into every solution, minimizing risks and maximizing trust.
            </p>

            <p className="mt-4 lg:text-lg text-sm text-white/70">
Beyond launch, we combine continuous monitoring and enterprise-grade security to ensure your systems remain reliable, compliant, and fully protected.
            </p>
       

          <div className="mt-10">
            <Button href={ROUTES.contact} size="lg">
              Meet Our Experts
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

        

      </Card>
      </div>
      </Section>
  );
}