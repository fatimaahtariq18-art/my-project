"use client";

export function WavesBackground() {
  return (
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
          src="/images/slider/video1.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-[#02064d]/20" />
    </div>
  );
}