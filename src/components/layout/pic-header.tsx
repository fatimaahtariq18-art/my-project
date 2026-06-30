import { Container } from "@/components/ui/container";
import Image from "next/image"; 
type PageHeaderProps = {
  title: string;
  description?: string;
  bgimage:string;
};

export function PicHeader({ title, description,bgimage }: PageHeaderProps) {
  return (
    
<div
  className="border-b border-border py-16 md:py-20 m-10 rounded-2xl relative overflow-hidden md:min-h-[500px] bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `url(${bgimage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>

  {/* Overlay (optional for readability) */}
  <div className="absolute inset-0 bg-black/40" />

  <Container size="wide" className=" relative z-30">
    <h1 className="text-2xl font-bold tracking-tight md:text-5xl text-white/90">
      {title}
    </h1>

    {description && (
      <p className="mt-4 lg:text-lg text-sm text-white/90">
        {description}
      </p>
    )}
  </Container>
</div>
  );
}
