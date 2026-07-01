import Image from "next/image";

export function OutcomesSection() {
  return (
    <section className="overflow-hidden lg:py-14">
  <div className=" flex max-w-7xl flex-col md:flex-row items-stretch gap-8 px-4 lg:px-0 lg:min-h-[600px]">
      {/* MOBILE HEADING */}
<div className="md:hidden px-4 text-foreground">
  <h2 className="text-3xl font-bold leading-tight">
    Solutions Aligned To Outcomes
  </h2>
</div>
        {/* LEFT SIDE */}
        <div className="relative flex-[1.1] hidden md:flex items-center md:p-16 lg:p-24 xl:p-28">

          {/* BACKGROUND SVG */}
          <div className="absolute inset-0 z-0">
            <svg
              className="w-full h-full object-fill"
              viewBox="0 0 700 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0 0H540C630 0 700 130 700 300C700 470 630 600 540 600H0V0Z"
                fill="url(#paint0_linear)"
              />
              <defs>
                <linearGradient
                  id="paint0_linear"
                  x1="0"
                  y1="0"
                  x2="700"
                  y2="600"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#031cbe" />
                  <stop offset="45%" stopColor="#000524" />
                  <stop offset="100%" stopColor="#022188" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* TITLE */}
          <h2 className="relative z-10 text-4xl sm:text-5xl lg:text-[90px] font-semibold tracking-tight text-white leading-[1.1] max-w-md">
            Solutions Aligned To Outcomes
          </h2>
        </div>

        {/* RIGHT SIDE */}

        <div className="flex-[0.9] flex flex-col justify-center gap-6 py-6 px-4 md:py-5 md:p-12 md:-ml-28 lg:-ml-36 z-20">

          {/* ITEM 1 */}
          <div className="flex items-start md:items-center gap-4 md:gap-5 group md:translate-x-2 lg:translate-x-3 transition">
            <div className="flex-shrink-0 w-14 h-14 md:w-20 md:h-20 bg-dark rounded-full flex items-center justify-center shadow-2xl group-hover:scale-105 transition">
              <Image
                src="/images/products/digital-experience.svg"
                alt="Digital Experience"
                height={30}
                width={30}
                className="md:h-10 md:w-10"
              />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-lg md:text-2xl font-bold tracking-tight text-dark-foreground/20 leading-tight">
                Digital Experience Partner
              </h3>
              <p className="text-sm md:text-lg text-foreground leading-relaxed max-w-lg">
                We collaborate to build custom hospitality software to elevate your guest journeys.
              </p>
            </div>
          </div>

          {/* ITEM 2 */}
          <div className="flex items-start md:items-center gap-4 md:gap-5 group md:translate-x-7 lg:translate-x-12 transition">
            <div className="flex-shrink-0 w-14 h-14 md:w-20 md:h-20 bg-dark rounded-full flex items-center justify-center shadow-2xl group-hover:scale-105 transition">
              <Image
                src="/images/products/technology-for.svg"
                alt="Technology"
                height={30}
                width={30}
                className="md:h-10 md:w-10"
              />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-lg md:text-2xl font-bold tracking-tight text-dark-foreground leading-tight">
                Technology for Sustainable Expansion
              </h3>
              <p className="text-sm md:text-lg text-foreground leading-relaxed max-w-lg">
                Our team builds adaptable hotel IT infrastructure to support your long-term growth.
              </p>
            </div>
          </div>

          {/* ITEM 3 */}
          <div className="flex items-start md:items-center gap-4 md:gap-5 group md:translate-x-7 lg:translate-x-12 transition">
            <div className="flex-shrink-0 w-14 h-14 md:w-20 md:h-20 bg-dark rounded-full flex items-center justify-center shadow-2xl group-hover:scale-105 transition">
              <Image
                src="/images/products/strategic-operations.svg"
                alt="Operations"
                height={30}
                width={30}
                className="md:h-10 md:w-10"
              />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-lg md:text-2xl font-bold tracking-tight text-dark-foreground leading-tight">
                Strategic Operations Enablement
              </h3>
              <p className="text-sm md:text-lg text-foreground leading-relaxed max-w-lg">
                We build scalable property software tailored to your operations.
              </p>
            </div>
          </div>

          {/* ITEM 4 */}
          <div className="flex items-start md:items-center gap-4 md:gap-5 group md:translate-x-3 lg:translate-x-6 transition">
            <div className="flex-shrink-0 w-14 h-14 md:w-20 md:h-20 bg-dark  rounded-full flex items-center justify-center shadow-2xl group-hover:scale-105 transition">
              <Image
                src="/images/products/reliability-you.svg"
                alt="Reliability"
                height={30}
                width={30}
                className="md:h-10 md:w-10"
              />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-lg md:text-2xl font-bold tracking-tight text-foreground leading-tight">
                Reliability You Can Trust
              </h3>
              <p className="text-sm md:text-lg text-foreground leading-relaxed max-w-lg">
                We secure your travel technology to safeguard your brand reputation.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}