import { getHomepageContent } from "@/content/home";
import {
  HeroSection,
  TrustBarSection,
 ServicesGridSection,
 TechStackSection,
 TechTechnologies,
 ModelsSection,
  CtaBannerSection,
  IndustriesSection,
  BusinessModelSection,
  TestimonialsSection,
} from "@/components/sections";

export default function HomePage() {
  const content = getHomepageContent();

  return (
    <>
      <HeroSection {...content.hero} />
      <TrustBarSection awards={content.awards} 
      clientLogos={content.clientLogos}/>
      <BusinessModelSection segments={content.businessSegments} />
        <TechTechnologies partners={content.techPartners} />
     <ServicesGridSection services={content.services} />
     <TechStackSection
        categories={content.techCategories}
        items={content.techStack}
      />
        
      <ModelsSection models={content.engagementModels} />
       
       <TestimonialsSection testimonials={content.testimonials} />
       <IndustriesSection industries={content.industries} />
      <CtaBannerSection {...content.cta} />
     
    </>
  );
}
