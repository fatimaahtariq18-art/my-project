
import { siteConfig } from "@/config/site.config";
import { FaWhatsapp } from "react-icons/fa";
import { CiMail } from "react-icons/ci";

export function TopBar() {
  return (
    <div className="hidden bg-surface text-sm text-black/80 lg:block">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1">
          <CiMail  className="hover:text-accent-hover cursor-pointer"/>
          <a
            href={`mailto:${siteConfig.email}`}
            className="transition-colors hover:text-accent-hover"
          >
            {siteConfig.email}
          </a>
          <span className="text-black/30">|</span>
          <span>{siteConfig.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaWhatsapp className="hover:text-accent-hover cursor-pointer"/>
        <a
          href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
          className="transition-colors hover:text-accent-hover"
        >
            
          {siteConfig.phone}
        </a>
        </div>
      </div>
    </div>
  );
}
