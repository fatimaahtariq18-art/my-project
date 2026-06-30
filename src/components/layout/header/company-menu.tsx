import Link from "next/link";
import { NavItem } from "@/types";
import { siteConfig } from "@/config/site.config";
import {
  Users,
  Rocket,
  Handshake,
  ThumbsUp,
  Building2,
  Lightbulb,
} from "lucide-react";
import { MapPin } from "lucide-react";
import {
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
type ProductsMegaMenuProps = {
  company: NavItem[];
    onClose?: () => void;
};

export function CompanyMegaMenu({
  company,
   onClose,
}: ProductsMegaMenuProps) {
    
  return (
    <div className="grid h-full w-full grid-cols-[1.1fr_0.7fr_0.9fr] gap-12 p-10">
    <div className="space-y-8">
  <p className="leading-8 text-muted-foreground">
    Technaz is a technology company focused
    on building digital products and smart automation
    solutions that help businesses improve efficiency,
    streamline operations and scale through modern
    software.
  </p>

  <div className="grid grid-cols-2 gap-6">

    <div className="flex gap-3">
      <Users className="text-accent" />
      <div>
        <h4 className="font-bold">95%</h4>
        <p>Client Retention</p>
      </div>
    </div>

    <div className="flex gap-3">
      <Rocket className="text-accent" />
      <div>
        <h4 className="font-bold">90%</h4>
        <p>Automation Efficiency</p>
      </div>
    </div>

    <div className="flex gap-3">
      <Handshake className="text-accent" />
      <div>
        <h4 className="font-bold">100+</h4>
        <p>Users Impacted</p>
      </div>
    </div>

    <div className="flex gap-3">
      <ThumbsUp className="text-accent" />
      <div>
        <h4 className="font-bold">10/10</h4>
        <p>Recommendations</p>
      </div>
    </div>

  </div>

</div>
<div className="space-y-5">

<div>

<h3 className="mb-4 flex items-center gap-2 text-lg text-accent font-semibold ">

<Building2 className="h-5 w-5"/>

Company

</h3>

<div className="flex flex-col">

 {company.map((product, index) => {
              const Icon = product.icon;

              return (
                  <Link
  key={product.href}
  href={product.href}
  onClick={onClose}
  className="flex items-center gap-2  rounded-xl p-1 transition-all">
                  <div className="hover:translate-x-2 hover:text-accent hover:underline">
                    <span>{product.label}</span>
                  </div>
                </Link>
              );
            })}

</div>

</div>

  <hr className="text-dark/30"/>
<h3 className="mb-5 flex items-center gap-1 text-lg font-semibold text-accent">

<Lightbulb className="h-5 w-5"/>

Find Us On

</h3>
<div className="flex items-center gap-4">
  {/* Instagram */}
  <a
    href={siteConfig.instagram}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-300 hover:border-[#E4405F] hover:bg-[#E4405F]"
  >
    <FaInstagram className="h-5 w-5 text-foreground transition-colors duration-300 group-hover:text-white" />
  </a>

  {/* LinkedIn */}
  <a
    href={siteConfig.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-300 hover:border-[#0A66C2] hover:bg-[#0A66C2]"
  >
    <FaLinkedinIn className="h-5 w-5 text-foreground transition-colors duration-300 group-hover:text-white" />
  </a>

</div>
      <hr className="text-dark/30"/>

<h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-accent">
  <MapPin className="h-5 w-5" />
  Visit Us
</h3>
<a
  href="https://www.google.com/maps/place/16+Almurta+Ave,+Coolaroo+VIC+3048,+Australia/"
  target="_blank"
  rel="noopener noreferrer"
  className="block leading-7 text-foreground text-md transition hover:text-accent"
>
  16 Almurta Ave,<br />
  Coolaroo VIC 3048,Australia<br />
  
</a>

</div>


<div className="space-y-4">
<p className="leading-8 text-muted-foreground">Based in Melbourne, we're a tight-knit team of designers, developers, and strategists who are passionate about building digital products that matter. We're not just service providers — we're partners invested in your success.</p>
<ul className="list-disc space-y-3 pl-5 text-muted-foreground">
<li>Continuous learning and latest technology adoption</li>
<li>Client-first mentality in every project</li>
</ul>
</div>
</div>
  );
}