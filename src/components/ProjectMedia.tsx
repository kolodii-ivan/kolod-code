"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A project card's picture: a still poster, and for some projects a short muted loop on top of it.
 * On a pointer device the loop plays while the card is hovered or focused; on a touch device it plays
 * while the card is mostly on screen. The video is not fetched until it first has to play, and reduced
 * motion keeps the poster only.
 */
export default function ProjectMedia({
  poster,
  video,
  alt,
  priority = false,
  dim = false,
}: {
  poster: string;
  video?: string;
  alt: string;
  priority?: boolean;
  dim?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const card = el?.closest<HTMLElement>("article");
    if (!el || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const play = () => {
      if (el.preload === "none") el.preload = "auto";
      el.play().catch(() => {});
    };
    const stop = () => {
      el.pause();
      setPlaying(false);
    };

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const enter = () => play();
      const leave = () => {
        stop();
        el.currentTime = 0;
      };
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      card.addEventListener("focusin", enter);
      card.addEventListener("focusout", leave);
      return () => {
        card.removeEventListener("mouseenter", enter);
        card.removeEventListener("mouseleave", leave);
        card.removeEventListener("focusin", enter);
        card.removeEventListener("focusout", leave);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => (entry.intersectionRatio >= 0.75 ? play() : stop()),
      { threshold: [0, 0.75] }
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are served as-is */}
      <img
        src={poster}
        alt={alt}
        width={960}
        height={600}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] ${
          dim ? "opacity-90" : ""
        }`}
      />
      {video && (
        <>
          <video
            ref={ref}
            src={video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onPlaying={() => setPlaying(true)}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 ${
              playing ? "opacity-100" : "opacity-0"
            }`}
          />
          <span
            aria-hidden="true"
            data-play-hint
            className={`absolute right-3 bottom-3 w-7 h-7 rounded-full bg-charcoal/80 text-terminal-green text-[10px] flex items-center justify-center shadow-sm transition-opacity duration-200 ${
              playing ? "opacity-0" : "opacity-100"
            }`}
          >
            ▶
          </span>
        </>
      )}
    </>
  );
}
