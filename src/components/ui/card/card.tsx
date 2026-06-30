import { cn } from "@/lib/utils";

type CardProps = React.ComponentProps<"div"> & {
  hover?: boolean;
};

export function Card({ className, hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-background p-6 shadow-sm group  ",
        hover && "transition-shadowm  transition-all duration-500 hover:bg-[linear-gradient(135deg,transparent_50%,rgba(250,122,90,0.20)_100%)] hover:border-accent-hover ", 
        className,
      )}
      {...props}
    />
    
  );
}
