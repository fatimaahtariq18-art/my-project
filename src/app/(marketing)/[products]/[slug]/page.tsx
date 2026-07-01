import { notFound } from "next/navigation";
import Image from "next/image";
import { Section,Heading,Card,Button } from "@/components/ui";
import {heroSlides} from "@/content/heroslider"
import { ROUTES } from "@/lib/constants";
import {getAllProductSlugs,getProductBySlug, processsteps,features} from "@/content/products";
import {PageSlider} from "@/components/layout";
import { getHomepageContent } from "@/content/home";
import { CtaBannerSection,TestimonialsSection,QuestionAnswerSection} from "@/components/sections";
import { FlexibleModelSection,ProcessStepSection,LeaderTrustSection,OutcomesSection } from "@/components/sections/products";
type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};
export async function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) return {};
return {
    title: product.title,
    path: ROUTES.product(slug),
  };
  
}
export default async function ProductDetailPage({
  params,
}:  ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }
    const content = getHomepageContent();
   return (
      
    <>
    <PageSlider slides={heroSlides} />
     <Section id={product.slug}>
      <Heading
                    eyebrow="Core Product"
                    title="Purpose-Built Software That Drives Results"
                    align="center"
                    className="mb-12"
                  />
                    <div className="mx-auto max-w-3xl">
                      <div className="flex-1">
                        <div className="mt-8 sm:mt-10">
                          <h2 className="text-lg font-semibold sm:text-xl text-accent">
                           {product.title}
                          </h2>
                        <p className="text-base leading-relaxed text-foreground sm:text-lg">
                          {product.description}
                        </p>
                  
                          <ul className="mt-4 space-y-3">
                            {product.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-3 text-primary-foreground before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-accent before:content-['']"
                              >
                                {feature}
                              </li>
                            ))}
                          </ul>
                          </div>
                      </div>
                    </div>
                  </Section>
                  <Section>
                 <div className="grid md:grid-cols-2 gap-10">
       <div className=" grid grid-cols-2 gap-5 ">
       {product.parts.map((p)=>(
    <Card className="p-2  overflow-hidden rounded-2xl  bg-muted/20 border border-dark/20 lg:p-6"hover key={p.title}>
      <div className=" mb-2 relative flex items-center justify-center rounded-full h-12 w-12 bg-muted group-hover:border group-hover:border-accent-hover ">
        <Image
        src={p.icon}
        alt={p.title}
        height={30}
        width={30}
        />
      </div>
      <h3 className="text-lg font-semibold text-dark">
        {p.title}
      </h3>
      <p className="mt-2 text-sm text-foreground">
        {p.description}
      </p>
    </Card>
       ))}
  </div>
 <div className="p-6 text-foreground rounded-xl relative overflow-hidden">
  <div className="flex flex-col items-center text-center">
    <Heading
      eyebrow={product.title}
      title={product.title}
      description={product.description}
      className="w-full"
    />

    <Button href={ROUTES.contact} size="md" className="mt-10">
      Discuss your needs
       <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  className="h-5 w-5 md:h-6 md:w-6 group-hover:rotate-45 ml-1 transition-transform duration-300 transition-transform duration-300"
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
       <OutcomesSection/>
        <FlexibleModelSection models={content.engagementModels} />
       
     <ProcessStepSection process={processsteps}/>
     <LeaderTrustSection features={features}/>
  <TestimonialsSection testimonials={content.testimonials} />
  <QuestionAnswerSection questions={product.question}/>
   <CtaBannerSection {...content.cta} />
    </>
  );
}
