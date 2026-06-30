import { PicHeader } from "@/components/layout";
import { MissionSection,VisionSection } from "@/components/sections/about";
import { siteConfig } from "@/config/site.config";
import { teamMembers,bgimg,items,vision,faqs} from "@/content/about";
import type { Metadata } from "next";
import { getHomepageContent } from "@/content/home";
import { CtaBannerSection,TestimonialsSection,QuestionAnswerSection} from "@/components/sections";
export const metadata:Metadata={
  title:"About",
  description: `Learn about ${siteConfig.name} — ${siteConfig.tagline}`,
 
};

export default function AboutPage() {
    const content=getHomepageContent();
  return (
    <>
      <PicHeader
      title="Your Dedicated Tech Partner"
      description="We're a focused software house based in Melbourne. No account managers, no offshore handoffs — just direct collaboration with the engineers actually building your product."
      bgimage={bgimg}
      />
      <MissionSection item={items}/>
      <VisionSection item={vision}/>
       <TestimonialsSection testimonials={content.testimonials} />
       <QuestionAnswerSection questions={faqs}/>
         <CtaBannerSection {...content.cta} />
    </>
  );
}
