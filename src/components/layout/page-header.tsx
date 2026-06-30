import { Container } from "@/components/ui/container";
type PageHeaderProps = { title: string; description?: string,video:string };
export function PageHeader({ title, description,video }: PageHeaderProps) {
  return (
    <div className="border-b border-border bg-dark py-16 md:py-3 lg:py-40 mb-10 relative overflow-hidden max-h-170">
      {" "}
        <div className="absolute inset-0 z-0">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      >
        <source
          src={video}
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-[#02064d]/20" />
    </div>{" "}
<Container className="relative z-10">
  <div className="flex flex-col justify-between">
    {/* Main Content */}
    <div className="flex flex-col lg:flex-row lg:justify-between">
      {/* Left Side */}
      <div className="max-w-[520px]">
        <h1 className="text-[70px] font-extrabold leading-[0.9] tracking-tight text-white md:text-[100px] xl:text-[130px]">
        
            <span className="block">
             Service
            </span>

        </h1>
      </div>

      {/* Right Side */}
      <div className="mt-12 max-w-[500px] lg:mt-20 lg:mr-8">
        <h2 className="text-5xl font-bold leading-tight text-white md:text-6xl">
          {title}
        </h2>

        {description && (
          <p className="mt-8 max-w-[420px] text-lg font-medium leading-8 text-white/95">
            {description}
          </p>
        )}
      </div>
    </div>
  </div>
</Container>
    </div>
  );
}
