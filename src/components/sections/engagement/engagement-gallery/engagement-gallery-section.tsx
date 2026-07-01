'use client'
import Image from "next/image";
import { Section, Heading, Card } from "@/components/ui";
import { Marquee,Carousel,CarouselSlide } from "@/components/shared";
import { Gallery } from "@/types";
type EngagementGallerySectionProps={
  gallerie:Gallery[];
};
export function EngagementGallerySection({gallerie}:EngagementGallerySectionProps) {
  return (
    <Section>
      <Heading
        eyebrow="Engagement Models"
        title="Choose How You Want to Work With Us"
        align="left"
        className="mb-12"
      />
    <div className="relative overflow-hidden hidden lg:flex">
  <Marquee duration={70} className="py-4">
  <div className="flex gap-4 xl:gap-6">
    {gallerie.map((item) => (
      <Card
        key={item.title}
        className="
          group
          relative
          w-[280px]
          h-[320px]
          sm:w-[320px]
          sm:h-[360px]
          lg:w-[340px]
          lg:h-[400px]
          xl:w-[380px]
          xl:h-[520px]
          flex-shrink-0
          overflow-hidden
          rounded-xl
          border-0
          transition-all
          duration-500
        "
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover group-hover:blur"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />

        <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
          <div>
            <p className="lg:text-5xl text-2xl font-bold opacity-90">{item.num}</p>
            <h3 className="mt-4 lg:text-2xl text-xl font-bold">{item.title}</h3>
          </div>

          <div className="opacity-0 group-hover:opacity-100 transition-all duration-500">
            <p className="text-sm text-white/90 max-w-lg lg:text-lg">
              {item.description}
            </p>
          </div>
        </div>
      </Card>
    ))}
  </div>
</Marquee>
</div>
{/* Mobile */}
<div className="lg:hidden">
  <Carousel autoplay autoplayDelay={3000} showDots>
    {gallerie.map((item) => (
      <CarouselSlide key={item.title}>
        <Card className="relative h-[420px] overflow-hidden rounded-xl border-0">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />

          <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
            <div>
              <p className="text-2xl font-bold">{item.num}</p>
              <h3 className="mt-3 text-xl font-bold">
                {item.title}
              </h3>
            </div>

            <p className="text-sm text-white/90">
              {item.description}
            </p>
          </div>
        </Card>
      </CarouselSlide>
    ))}
  </Carousel>
</div>

    </Section>
  );
}