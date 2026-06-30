import Link from "next/link";
import { NavItem } from "@/types";
import { Button, Card } from "@/components/ui";
import { clientLogos} from "@/content/navigation";
import { Marquee } from "@/components/shared";
import { ROUTES } from "@/lib/constants";
type ProductsMegaMenuProps = {
  products: NavItem[];
    onClose?: () => void;
};

export function ProductsMegaMenu({
  products,
   onClose,
}: ProductsMegaMenuProps) {
    
  return (
      <div className="grid grid-cols-[280px_1fr] gap-8 w-full">


        <div className="border-r pr-6 border-dark/30 ">
          <div className="space-y-2">
            {products.map((product, index) => {
              const Icon = product.icon;

              return (
                  <Link
  key={product.href}
  href={product.href}
  onClick={onClose}
  className={`flex mt-4 items-center gap-3 rounded-xl p-4 transition-all
    ${
      index ===0
        ? "border bg-accent/20 text-accent"
        : "hover:text-accent"
    }`}
>
                  {Icon && <Icon className="h-5 w-5" />}

                  <span className="font-medium">
                    {product.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>


        <div className="space-y-6">


          <div className=" flex items-start justify-between gap-8">

            <p className="max-w-2xl text-muted-foreground leading-7">
              We empower businesses with scalable digital products,
              streamlining operations, simplifying workflows, and
              improving customer experiences.
            </p>

            
          </div>
          <hr className="text-dark/30"/>

          <div>
            <h3 className="mb-3 text-xl font-semibold text-accent">
              Companies that we have worked with
            </h3>
            <div className="max-w-[700px] overflow-hidden">
  <Marquee duration={10}>
    <div className="flex items-center gap-6">
      {clientLogos.map((company) => (
        <Card 
          key={company.client}
          className="flex h-16 w-40 shrink-0 items-center border-none justify-center"
        >
          <img
            src={company.logo}
            alt={company.client}
            className="max-h-10 object-contain"
          />
        </Card>
      ))}
    </div>
  </Marquee>
</div>
          </div>

          <hr className="text-dark/30"/>


          <div className="space-y-4">

            <p className="text-muted-foreground max-w-lg leading-7">
              "Working with our team was fantastic. Their expertise
              in Next.js, React and backend development significantly
              improved our project. Highly recommended!"
            </p>

            <div>
              <span className="font-semibold text-orange-500">
                Antonio
              </span>

              <span className="text-muted-foreground">
                {" "}
                / Founder, ptrsclub
              </span>
            </div>

          </div>

           <hr className="text-dark/30"/>


          <div className="flex items-center justify-between">
<div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
  <div className="max-w-xl">
    <h3 className="text-lg lg:text-xl font-semibold text-accent">
      Let's Build Your Next Project Together
    </h3>

    <p className="mt-2 text-muted-foreground">
      With over 1000 tech experts, we're ready to discuss your project.
    </p>
  </div>

  <Link
    href={ROUTES.contact}
    onClick={onClose}
    className="inline-flex h-10 w-fit items-center justify-center rounded-lg bg-dark-surface px-6 text-white"
  >
    Schedule a Call
  </Link>
</div>

          </div>

        </div>

      </div>
  );
}