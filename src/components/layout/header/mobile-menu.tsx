"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import { mainNavigation } from "@/content/navigation";
import { siteConfig } from "@/config/site.config";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button} from "@/components/ui";

import type { NavItem } from "@/types";
export function MobileMenu() {
  const [open, setOpen] = useState(false);
const [openItem, setOpenItem] = useState<string | null>(null);
function toggleItem(label: string) {
  if (openItem === label) {
    setOpenItem(null);
  } else {
    setOpenItem(label);
  }
}
useEffect(() => {
  if (open) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }

  return () => {
    document.body.style.overflow = "";
  };
}, [open]);
  return (
    <div className="lg:hidden md:hidden">
      <button
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {open && (
  <>
    {/* Overlay */}
<div
  onClick={() => setOpen(false)}
  className="fixed inset-0 z-40 bg-black/50 backdrop-blur-lg"
/>
    <div
  className="
    fixed
    top-0
    right-0
    z-50
    max-h-[900px]
    w-[440px]
    max-w-full
    bg-background
    shadow-2xl
    border-l
    border-border
    overflow-hidden
  "
>


        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <Link href={ROUTES.home} onClick={() => setOpen(false)}>
            <img
              src={siteConfig.logo}
              alt={siteConfig.name}
              className="h-10"
            />
          </Link>

          <button onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <nav className="space-y-2">
            {mainNavigation.map((item) => (
             
              <div key={item.label}>
                {item.children?.length ? (
                  
                  <>
    <button
  onClick={() => toggleItem(item.label)}
  className={cn(
    "flex w-full gap-2 items-center py-4 text-left text-xl font-medium transition-colors cursor-pointer",
    openItem === item.label
      ? "text-accent underline underline-offset-8"
      : "text-foreground hover:text-accent"
  )}
>
  {item.label}

  <svg
    className={cn(
      "h-4 w-4 transition-transform",
      openItem === item.label && "rotate-180"
    )}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
</button>

                    {openItem === item.label && (
                      <div className="space-y-3 pb-4 pl-4">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="block flex gap-3 text-sm text-muted-foreground hover:text-primary"
                          >
                            <child.icon className="h-5 w-5"/>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-medium"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Contact Button */}
          <Button
            href={ROUTES.contact}
            className="mt-8"
            onClick={() => setOpen(false)}
          >
            Contact Us
            
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-1 h-5 w-5 transition-transform duration-300 group-hover:rotate-45"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
              />

              <path d="M9 15L15 9" />

              <path d="M9 9h6v6" />
            </svg>
          </Button>
        </div>

        {/* Footer */}
        {/* Footer */}
        <br className="text-dark/50"/>
<div className="border-t border-border px-6 py-6">
  <div className="flex items-center justify-center gap-4">
    <Link
      href={siteConfig.instagram}
      target="_blank"
      className="flex h-16 w-16 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
    >
      <img src="/images/about/linkedin.png" className="h-8 w-8 rounded-sm" />
    </Link>
    <Link
      href={siteConfig.linkedin}
      target="_blank"
      className="flex h-16 w-16 items-center justify-center rounded-full border border-border  transition-colors hover:border-primary hover:text-primary"
    >
      <img src="/images/about/instagram.jpg" className="h-8 w-8 rounded-sm" />
    </Link>
  </div>
</div>

      </div>
  
   </>
      )}
    </div>
  );
}