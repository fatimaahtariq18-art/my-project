import type { Metadata } from "next";
import Link from "next/link";

import { Card,Section,Container,Heading } from "@/components/ui";
import { siteConfig } from "@/config/site.config";
import { ROUTES } from "@/lib/constants";
import { getSiteMapData } from "@/lib/sitemap";
import { Network } from "lucide-react";

export const metadata: Metadata = {
  title: "Sitemap",
  description: `Explore every page of ${siteConfig.name}.`,
};

function formatTitle(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="rounded-2xl border p-8 shadow-sm">
      <div className="mb-8 flex items-center gap-3">
        <span className="h-8 w-1 rounded-full bg-accent" />
        <h2 className="text-3xl font-bold">{title}</h2>
      </div>

      <div className="grid gap-x-16 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
       {children} 
      </div>
    </Card>
  );
}

export default function SiteMapPage() {
  const { pages, services, products } = getSiteMapData();

  return (
    <>
      {/* Hero */}
      <Section className="bg-dark">
       <Container>
          <div className="flex gap-3">
  <Network className="h-10 w-10 text-white/70" />
  <h1 className="text-5xl font-bold tracking-tight text-white">
    Sitemap
  </h1>
</div>
  
          <p className="mt-4 text-lg text-white">
            Every page and section in one place.
          </p>
        </Container>
        </Section>

      {/* Content */}
      <Section className="py-16" background="muted">
        <div className="container mx-auto max-w-6xl space-y-8 px-4">
          <SectionCard title="Main">
              {pages.map((page) => (
  <Link
    key={page.href}
    href={page.href}
    className="group flex items-center justify-between rounded-lg border border-transparent px-3 py-3 text-foreground transition-all hover:bg-accent/10 hover:border-accent/50 hover:text-accent"
  >
    <span>{page.title}</span>
  </Link>
                

            ))}
          </SectionCard>

          <SectionCard title="Services">
            {services.map((slug) => (
              <Link
                key={slug}
                href={ROUTES.service(slug)}
                className="group flex items-center justify-between rounded-lg border border-transparent px-3 py-3 text-foreground transition-all hover:bg-accent/10 hover:border-accent/50 hover:text-accent"
              >
                {formatTitle(slug)}
              </Link>
            ))}
          </SectionCard>

          <SectionCard title="Products">
            {products.map((slug) => (
              <Link
                key={slug}
                href={ROUTES.product(slug)}
                className="group flex items-center justify-between rounded-lg border border-transparent px-3 py-3 text-foreground transition-all hover:bg-accent/10 hover:border-accent/50 hover:text-accent"
              >
                {formatTitle(slug)}
              </Link>
            ))}
          </SectionCard>
        </div>
      </Section>
    </>
  );
}