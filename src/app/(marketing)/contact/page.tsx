import { Section } from "@/components/ui/section";
import { ContactForm } from "@/components/form/contact-form";
import { siteConfig } from "@/config/site.config";
import type { Metadata } from "next";
import { Card } from "@/components/ui";
import { CiMail, CiClock2 } from "react-icons/ci";
import { FaPhoneAlt } from "react-icons/fa";
import { ROUTES } from "@/lib/constants";
export const metadata :Metadata={
   title:"Contact",
  description: `Get in touch with ${siteConfig.name} to discuss your project.`,
} 
export default function ContactPage() {
  return (
    <>
      <Section>
        <div className="max-w-4xl">
          <h2 className="text-2xl font-semibold">
            Let's Build Something Great
          </h2>

          <p className="mt-4 text-primary-foreground leading-relaxed">
            Have an idea? A challenge to solve? We'd love to hear about it. Get in touch and let's start a conversation.
            <br />
            We'll get back to you within 1–2 business days.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 mt-8">
          <div className="w-full md:flex-1 md:min-w-0 overflow-hidden rounded-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3158.5870395854245!2d144.93170837587812!3d-37.65891167201472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad6506c183e948b%3A0x1fab8aa0f95bab1e!2s16%20Almurta%20Ave%2C%20Coolaroo%20VIC%203048%2C%20Australia!5e0!3m2!1sen!2s!4v1780958199006!5m2!1sen!2s"
              className="w-full h-64 sm:h-80 md:h-[600px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="w-full md:flex-1 md:min-w-0">
            <ContactForm />
          </div>
        </div>
      </Section>

      <Section background="muted" className="overflow-hidden">
        <div className="flex flex-wrap gap-6 ml-3">
          <Card className="min-w-[24rem] p-6">
            <div className="flex items-center gap-3">
              <CiMail className="h-6 w-6 text-accent" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Email Us</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-1 block text-sm font-semibold text-foreground hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">We reply within 24 hours</p>
          </Card>

          <Card className="min-w-[24rem] p-6">
            <div className="flex items-center gap-3">
              <FaPhoneAlt className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-foreground">Call Us</p>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="mt-1 block text-sm font-semibold text-foreground hover:text-accent"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Mon–Fri, 9am–6pm AEST</p>
          </Card>
          <Card className="min-w-[24rem] p-6">
            <div className="flex items-center gap-3">
              <CiClock2 className="h-6 w-6 text-accent" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Business Hours</p>
                <p className="mt-1 text-sm font-semibold">Mon–Fri: 9:00 AM – 6:00 PM</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">AEST (Melbourne, Australia)</p>
          </Card>
        </div>
      </Section>
    </>
  );
}


