import Link from "next/link";
import { Card, Button } from "@/components/ui";
import { NavItem } from "@/types";
import { engagementModels } from "@/content/enagement-models";
import { ROUTES } from "@/lib/constants";
import { testimonials } from "@/content/testimonials";
import {Carousel,CarouselSlide} from "@/components/shared";
type ProductsMegaMenuProps = {
  models: NavItem[];
  onClose?: () => void;
};
export function EngagementMegaMenu({
  models,
  onClose,
}: ProductsMegaMenuProps) {
    const eng=engagementModels
  return (
      <div className="grid grid-cols-[1fr_420px] gap-8 m-5">
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-between">
          <div className="space-y-3">
            {models.map((product) => {
              const Icon = product.icon;
                 const engagement = eng.find(
                (e) => e.title === product.label
                 );
                 console.log(product.href)
              return (
                <Link
                  key={product.href}
                  href={product.href}
                  onClick={onClose}
                  className="flex gap-4"
                >
                  {Icon && (
                    <div className="mt-3">
                      <Icon className="h-7 w-7 " />
                    </div>
                  )}

                  <div>
                    <h3 className=" text-accent mt-2 font-semibold text-lg transition-colors hover:underline">
                      {product.label}
                    </h3>
                    
                    <p className="mt-2 max-w-md text-md leading-8 text-primart-foreground/80">
                      {engagement?.shortdes}
                      
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* DISCOVER BUTTON */}
          <div className="mt-5">
            <Button
              href={ROUTES.contact}
              className=""
            >
              Discover More ↗
            </Button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="border-l border-dark/30 pl-10">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold text-accent">
              Hear From Our Clients
            </h3>
          </div>

          <div className="mt-5 text-sm  ">
           <Carousel autoplay autoplayDelay={2000} showDots>
             {testimonials.map((item) => (
               <CarouselSlide key={item.id}>                 
                <p className="text-foreground/80">{item.quote}</p>
                <p className="text-accent mt-3">{item.author} |founder</p> 
               </CarouselSlide>
             ))}
           </Carousel>
          </div>
        </div>
      </div>
  );
}