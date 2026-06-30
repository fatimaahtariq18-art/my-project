"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { EngagementModel } from "@/types";

type Props = {
  models: EngagementModel[];
};

export function EngagementModelsSection({ models }: Props) {
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");

      const index = models.findIndex(
        (model) => model.slug === hash
      );

      if (index >= 0) {
        setActiveIndex(index);
      } else {
        setActiveIndex(0);
      }
    };

    syncHash();

    window.addEventListener("hashchange", syncHash);

    return () => {
      window.removeEventListener("hashchange", syncHash);
    };
  }, [models, pathname]);

  const active = models[activeIndex];

  const handleTabClick = (index: number) => {
    setActiveIndex(index);

    window.history.replaceState(
      null,
      "",
      `/engagement-models#${models[index].slug}`
    );
  };

  return (
    <Section id="engagement-models">
      <Heading
        eyebrow="Engagement Models"
        title="Growth-Focused Digital Services"
        align="center"
        className="mb-12"
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Tabs */}
        <div className="flex flex-col gap-3 lg:col-span-4">
          {models.map((model, index) => (
            <button
              key={model.slug}
              onClick={() => handleTabClick(index)}
              className={cn(
                "rounded-xl px-5 py-4 text-left transition-all",
                activeIndex === index
                  ? "bg-surface shadow-lg"
                  : "bg-background hover:bg-surface"
              )}
            >
              <h3 className="font-semibold">{model.title}</h3>

              <p className="mt-1 text-sm opacity-70">
                {model.subtitle}
              </p>
            </button>
          ))}
        </div>

        {/* Right Content */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border bg-surface p-8"
            >
              <h2 className="text-3xl font-bold">
                {active.title}
              </h2>

              <p className="mt-5">
                {active.description}
              </p>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <h4 className="mb-3 font-semibold">
                    Includes
                  </h4>

                  <ul className="space-y-2">
                    {active.includes.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold">
                    Best For
                  </h4>

                  <ul className="space-y-2">
                    {active.bestSuitedFor.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button
                href="/contact"
                className="mt-8"
              >
                Learn More
              </Button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}