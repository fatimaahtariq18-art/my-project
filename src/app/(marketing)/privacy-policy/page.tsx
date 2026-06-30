import { PrivacySection } from "@/components/sections";
import { MainSection } from "@/components/layout/footer/mainsection";
import { ShieldCheck } from "lucide-react";
import { privacy } from "@/content/footerdata";
import type { Metadata } from "next";
import { CtaBannerSection } from "@/components/sections";
import { getHomepageContent } from "@/content/home";
export const metadata:Metadata={
  title:"Privacy & Policy",
  description: "Learn about Privacy and policies",
};
export default function PrivacyPage() {
    const content=getHomepageContent();
  return (
    <>
          <MainSection title="Privacy Policy" icon={ShieldCheck} description="Learn how Technaz Technology collects, uses, and protects your personal data while you explore our website and services." />
          <PrivacySection privacysec={privacy}/>
         <CtaBannerSection {...content.cta} />
    </>
  );
}