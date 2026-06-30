import {PrivacySection} from "@/components/sections/privacy/privacy-section";
import { MainSection } from "@/components/layout/footer/mainsection";
import { ScrollText } from "lucide-react";
import { condition } from "@/content/footerdata";
import type { Metadata } from "next";
import { CtaBannerSection } from "@/components/sections";
import { getHomepageContent } from "@/content/home";
export const metadata:Metadata={
  title:"Terms & Conditions",
  description: "Learn about Terms and Conditions",
};
export default function     TermConditionsPage() {
    const content=getHomepageContent();
  return (
    <>
          <MainSection title="Terms & Conditions" icon={ScrollText} description="Read the terms that govern your use of Technaz website, content, and services." />
          <PrivacySection privacysec={condition}/>
         <CtaBannerSection {...content.cta} />
    </>
  );
}