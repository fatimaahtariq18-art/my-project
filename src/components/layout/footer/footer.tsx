"use client";

import { useState } from "react";
import Link from "next/link";
import { footerNavigation } from "@/content/navigation";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { FaInstagram,FaLinkedinIn } from "react-icons/fa";
import { ROUTES } from "@/lib/constants";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="relative overflow-hidden bg-dark text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(242,101,34,0.08),transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-2xl font-bold">{siteConfig.name}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              {siteConfig.tagline}
            </p>

            <form
              className="mt-8"
              onSubmit={(e) => {
                e.preventDefault();
                setEmail("");
              }}
            >
              <p className="mb-3 text-sm font-medium">Subscribe</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="h-11 flex-1 rounded-full border border-dark-border bg-dark-surface px-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-accent"
                />
                <Button type="submit" size="sm">
                  →
                </Button>
              </div>
            </form>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            <FooterColumn title="Services" links={footerNavigation.services} />
            <FooterColumn title="Industries" links={footerNavigation.industries} />
          </div>
        </div>

       {/* Large Background Text */}
<div className="mt-16 hidden md:block overflow-hidden">
  <h2 className="pointer-events-none select-none text-center text-[90px] font-black uppercase leading-none tracking-tight text-white/[0.09] sm:text-[120px] lg:text-[180px]">
    {siteConfig.name}
  </h2>
</div>

{/* Bottom Footer */}
<div className="border-t border-dark-border pt-8">
  <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

    {/* Address & Copyright */}
    <div className="text-sm text-white/60">
      <p className="font-medium text-white">
        {siteConfig.address}
      </p>

      <p className="mt-1">
        {siteConfig.phone}
      </p>

      <p className="mt-4">
        © {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.
      </p>
    </div>

    {/* Social Icons */}
    <div className="flex items-center gap-3">
      <Link
        href={siteConfig.instagram}
        target="_blank"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-dark-border bg-dark-surface transition hover:border-accent hover:text-accent"
      >
        <FaInstagram className="h-4 w-4" />
      </Link>

      <Link
        href={siteConfig.linkedin}
        target="_blank"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-dark-border bg-dark-surface transition hover:border-accent hover:text-accent"
      >
        <FaLinkedinIn className="h-4 w-4" />
      </Link>
    </div>

    {/* Footer Links */}
    <div className="flex flex-wrap items-center gap-6 text-sm text-white/60">
      <Link
        href={ROUTES.privacypolicy}
        className="transition-colors hover:text-accent"
      >
        Privacy Policy
      </Link>

      <Link
        href={ROUTES.termsconditions}
        className="transition-colors hover:text-accent"
      >
        Terms & Conditions
      </Link>

    <Link
  href={ROUTES.sitemap}
  className="transition-colors hover:text-accent"
>
  Sitemap
</Link>
    </div>
  </div>
</div>
      </div>
    </footer>
  );
}
