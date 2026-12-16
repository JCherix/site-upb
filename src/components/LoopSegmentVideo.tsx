"use client";

import { useEffect, useRef } from "react";

/** Muted background video that loops only the first `end` seconds of the file. */
export function LoopSegmentVideo({
  src,
  poster,
  end,
  className,
}: {
  src: string;
  poster?: string;
  end: number;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const restart = () => {
      video.currentTime = 0;
      void video.play().catch(() => {});
    };
    const onTime = () => {
      if (video.currentTime >= end) restart();
    };
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("ended", restart);
    return () => {
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("ended", restart);
    };
  }, [end]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      autoPlay
      muted
      playsInline
      preload="metadata"
      aria-hidden
    />
  );
}
