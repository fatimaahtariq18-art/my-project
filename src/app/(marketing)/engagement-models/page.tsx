import { engagementModels, bgimg,customerneeds,gallery,engamentfaqs } from "@/content/enagement-models";
import { PicHeader } from "@/components/layout/pic-header";
import { Metadata } from "next";
import { Heading } from "@/components/ui";
import { getHomepageContent } from "@/content/home";
import { TrustBarSection,CtaBannerSection, QuestionAnswerSection,} from "@/components/sections";
import { EngagementModelsSection, CustomerOutcomeSection,EngagementGallerySection,BenefitModelSection,ProcessSection } from "@/components/sections/engagement"

export const metadata: Metadata = {
  title: "Enagagement Models",
  description: "",
};
export default function EngagementModelPage() {
    const content = getHomepageContent();
  return (
    <>
      <Heading
        title="Tailored Engagement, Maximum Value"
        eyebrow="Start lean, scale confidently, and adjust seamlessly."
        align="center"
        className="pt-4"
      />
      <PicHeader
        bgimage={bgimg}
        title="ENGAGEMENT MODEL"
        description="Choose an engagement structure that fits your business today, while leaving room for where you're headed next."
      />
      <CustomerOutcomeSection outcomes={customerneeds} />
      <BenefitModelSection />
      <EngagementModelsSection models={engagementModels} />
      <TrustBarSection awards={content.awards}/>
      <EngagementGallerySection gallerie={gallery}/>
      <ProcessSection/>
      <QuestionAnswerSection questions={engamentfaqs} />
      <CtaBannerSection {...content.cta} />
      
    </>
  );
}