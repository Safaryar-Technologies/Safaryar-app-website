"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type Slide = {
  src: string;
  alt: string;
};

export default function ServicesCarousel({
  intervalMs = 4500,
}: {
  intervalMs?: number;
}) {
  const slides: Slide[] = useMemo(
    () => [
      { src: "/services/flight.jpeg", alt: "Flights" },
      { src: "/services/bus.png", alt: "Bus" },
      { src: "/services/hotel.jpg", alt: "Hotels" },
    ],
    [],
  );

  // Seamless loop by cloning the first slide at the end
  const total = slides.length;
  const [index, setIndex] = useState(0); // 0..total (total is the clone)
  const [paused, setPaused] = useState(false);
  const [animate, setAnimate] = useState(true);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;

    timerRef.current = window.setInterval(() => {
      setIndex((i) => i + 1);
    }, intervalMs);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [paused, intervalMs]);

  // When we reach the cloned slide, jump back to the real first slide without animation
  useEffect(() => {
    if (index !== total) return;

    const t = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);

      // Re-enable animation after the jump
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
    }, 700);

    return () => window.clearTimeout(t);
  }, [index, total]);

  const visibleDotsIndex = index === total ? 0 : index;

  return (
    // ✅ Force carousel to behave consistently in RTL/LTR
    <div
      dir="ltr"
      className="mt-8 rounded-2xl border border-app bg-card p-4 md:p-6"
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-app bg-app"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className={[
            "flex",
            animate ? "transition-transform duration-700 ease-out" : "",
          ].join(" ")}
          // ✅ Always LTR math
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {/* Real slides */}
          {slides.map((s) => (
            <div key={s.src} className="relative min-w-full">
              <div className="relative aspect-[16/7] w-full">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 900px"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
              </div>
            </div>
          ))}

          {/* Clone first slide */}
          <div className="relative min-w-full">
            <div className="relative aspect-[16/7] w-full">
              <Image
                src={slides[0].src}
                alt={slides[0].alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 900px"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-2">
          {slides.map((_, i) => {
            const active = i === visibleDotsIndex;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setAnimate(true);
                  setIndex(i);
                }}
                className={[
                  "h-2.5 w-2.5 rounded-full border transition",
                  active
                    ? "bg-white/90 border-white/90"
                    : "bg-white/30 border-white/40 hover:bg-white/50",
                ].join(" ")}
                aria-label={`Go to slide ${i + 1}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
