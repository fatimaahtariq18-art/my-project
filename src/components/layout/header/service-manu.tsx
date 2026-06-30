"use client";

import Link from "next/link";
import Image from "next/image";

import { NavItem } from "@/types";
import { techStack } from "@/content/tech-stack";
import { Card } from "@/components/ui";
import { Marquee } from "@/components/shared";
import { ROUTES } from "@/lib/constants";

type ServicesMegaMenuProps = {
  services: NavItem[];
  onClose?: () => void;
};

export function ServicesMegaMenu({
  services,
  onClose,
}: ServicesMegaMenuProps) {
  const columns = [
    techStack.filter((_, i) => i % 2 === 0),
    techStack.filter((_, i) => i % 2 === 1),
  ];

return (
  <div className="grid grid-cols-[42%_48%]">
    {/* ================= LEFT ================= */}
    <div className="border-r border-border p-8">
      <div className="space-y-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <Link
              key={service.href}
              href={service.href}
              onClick={onClose}
              className=" flex items-center gap-4 transition-colors"
            >
              {Icon && (
                <div className="flex h-11 w-11 items-center justify-center rounded-xl transition">
                  <Icon className="h-6 w-6 hover:text-accent" />
                </div>
              )}

              <span className="text-lg font-medium hover:text-accent">
                {service.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>

    {/* ================= RIGHT ================= */}
    <div className="grid grid-cols-[65%_55%]">
      {/* Technology */}
      <div className="grid grid-cols-2 gap-6 overflow-hidden p-8">
        {columns.map((column, index) => (
          <Marquee
            key={index}
            vertical
            reverse={index % 2 === 1}
            duration={20}
            className="h-[420px]"
          >
            <div className="flex flex-col gap-6">
              {column.map((tech) => (
                <Card
                  key={tech.name}
                  className="flex h-20 w-20 items-center justify-center rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </Card>
              ))}
            </div>
          </Marquee>
        ))}
      </div>

      {/* CTA */}
      <div className="flex flex-col justify-center border-l border-border p-2">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Build With Us
        </span>

        <h3 className="mt-2 text-2xl font-bold leading-tight">
          Let's Create
          <br />
          Something Great
        </h3>

        <p className="mt-5 text-sm leading-7 text-muted-foreground">
          From modern websites to enterprise software, we deliver fast,
          scalable and user-focused digital solutions that help your
          business grow.
        </p>

        <Link
          href={ROUTES.contact}
          onClick={onClose}
          className="mt-8 inline-flex w-fit items-center rounded-xl bg-accent px-7 py-3 font-semibold text-white transition hover:scale-105"
        >
          Start Your Project →
        </Link>
      </div>
    </div>
  </div>
);
}