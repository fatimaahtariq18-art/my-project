"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { Section, Container, Card, Button } from "@/components/ui";
import {
  sliderBackgroundMotion,
  sliderTextMotion,
  sliderCardMotion,
} from "@/components/shared";

import { heroSlides } from "@/content/heroslider";
type Slide = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
};

type HeroSliderProps = {
  slides?: Slide[];
};

export function PageSlider({ slides = heroSlides }: HeroSliderProps) {
  const [index, setIndex] = useState(0);

  const current = slides[index];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      <Section className="relative max-h-150 overflow-hidden py-0 lg:hidden">
        <Image
          src={current.image}
          alt={current.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <Container
          size="narrow"
          className="relative z-10 flex min-h-150 items-center"
        >
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {current.subtitle}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight">
              {current.title}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/80">
              {current.description}
            </p>

            <div className="mt-8">
              <Button size="sm">Start Conversation</Button>
            </div>
          </div>
        </Container>
        {/* Mobile Dots */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-primary" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
      </Section>
      {/* DESKTOP SLIDER  */}
      <Section className="relative hidden h-screen overflow-hidden py-0 lg:block mb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.image}
            initial={sliderBackgroundMotion.initial}
            animate={sliderBackgroundMotion.animate}
            exit={sliderBackgroundMotion.exit}
            transition={sliderBackgroundMotion.transition}
            className="absolute inset-0"
          >
            <Image
              src={current.image}
              alt={current.title}
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        <Container className="relative z-10 flex h-full items-center justify-between">
          {/* Left Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={sliderTextMotion.initial}
              animate={sliderTextMotion.animate}
              exit={sliderTextMotion.exit}
              transition={sliderTextMotion.transition}
              className="max-w-2xl text-white"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                {current.subtitle}
              </p>

              <h1 className="mt-4 text-6xl font-bold leading-tight">
                {current.title}
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
                {current.description}
              </p>

              <div className="mt-8">
                <Button size="lg" className="group">
                  Start Conversation
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-5 w-5 md:h-6 md:w-6 group-hover:rotate-45 ml-1 transition-transform duration-300"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 15L15 9" />
                    <path d="M9 9h6v6" />
                  </svg>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Cards */}
          <div className="flex gap-4">
            {slides.map((slide, i) => (
              <motion.div
                key={slide.title}
                onClick={() => setIndex(i)}
                animate={
                  i === index
                    ? sliderCardMotion.active
                    : sliderCardMotion.inactive
                }
                transition={sliderCardMotion.transition}
                className="cursor-pointer"
              >
                <Card className="relative h-72 w-52 overflow-hidden p-0">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-black/40" />

                  <div className="absolute bottom-4 left-4 right-4 text-primary">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {slide.subtitle}
                    </p>

                    <h3 className="mt-1 text-sm font-bold">{slide.title}</h3>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>

        {/* Desktop Dots */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-primary" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
