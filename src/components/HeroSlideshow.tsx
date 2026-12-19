"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";

interface HeroSlideshowProps {
  photos: string[];
}

const DISPLAY_MS = 3000;
const FADE_MS = 1500;
const RETRY_MS = 200;

export function HeroSlideshow({ photos }: HeroSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadingInIndex, setFadingInIndex] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<Set<number>>(new Set());
  const reduceMotion = useReducedMotion();

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isTransitioningRef = useRef(false);
  const currentIndexRef = useRef(0);
  const loadedRef = useRef(new Set<number>());
  const advanceRef = useRef<() => void>(() => {});

  // Keep refs in sync with state so timer callbacks read fresh values
  // without causing the timer effect to reset.
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    loadedRef.current = loaded;
  }, [loaded]);

  useEffect(() => {
    advanceRef.current = () => {
      if (photos.length <= 1 || isTransitioningRef.current) return;

      const target = (currentIndexRef.current + 1) % photos.length;

      if (!loadedRef.current.has(target)) {
        timerRef.current = setTimeout(() => advanceRef.current(), RETRY_MS);
        return;
      }

      isTransitioningRef.current = true;
      setFadingInIndex(target);

      timerRef.current = setTimeout(() => {
        setCurrentIndex(target);
        setFadingInIndex(null);
        isTransitioningRef.current = false;
        timerRef.current = setTimeout(
          () => advanceRef.current(),
          DISPLAY_MS
        );
      }, FADE_MS);
    };
  });

  useEffect(() => {
    if (photos.length <= 1 || reduceMotion) return;

    const clearTimer = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    timerRef.current = setTimeout(() => advanceRef.current(), DISPLAY_MS);

    const handleVisibility = () => {
      clearTimer();
      if (!document.hidden) {
        timerRef.current = setTimeout(() => advanceRef.current(), DISPLAY_MS);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      clearTimer();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [photos.length, reduceMotion]);

  const handleLoad = (idx: number) => {
    setLoaded((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  };

  if (photos.length === 0) {
    return (
      <div className="absolute inset-0 bg-pine">
        <div className="absolute inset-0 bg-gradient-to-b from-pine/60 via-pine/30 to-pine/70" aria-hidden="true" />
      </div>
    );
  }

  if (reduceMotion) {
    return (
      <div className="absolute inset-0 bg-pine">
        <div className="absolute inset-0">
          <Image
            src={photos[0]}
            alt=""
            fill
            sizes="100vw"
            quality={75}
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-pine/60 via-pine/30 to-pine/70" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-pine">
      {photos.map((photo, idx) => {
        const isCurrent = idx === currentIndex;
        const isFadingIn = idx === fadingInIndex;
        const isNext = idx === (currentIndex + 1) % photos.length;
        const isZooming = isFadingIn || isCurrent;

        const opacity = isCurrent || isFadingIn ? 1 : 0;
        const zIndex = isFadingIn ? 20 : isCurrent ? 10 : 1;

        return (
          <div
            key={idx}
            className="absolute inset-0 transition-opacity ease-in-out"
            style={{
              opacity,
              zIndex,
              transitionDuration: `${FADE_MS}ms`,
            }}
          >
            <div
              className="absolute inset-0 transition-transform ease-linear will-change-transform"
              style={{
                transform: isZooming ? "scale(1.04)" : "scale(1)",
                transitionDuration: `${DISPLAY_MS}ms`,
              }}
            >
              <Image
                src={photo}
                alt=""
                fill
                sizes="100vw"
                quality={75}
                priority={idx === 0}
                loading={idx === 0 || isNext ? "eager" : "lazy"}
                className="object-cover"
                onLoad={() => handleLoad(idx)}
              />
            </div>
          </div>
        );
      })}

      {/* Dark gradient for readable text */}
      <div
        className="absolute inset-0 z-30 bg-gradient-to-b from-pine/60 via-pine/30 to-pine/70"
        aria-hidden="true"
      />
    </div>
  );
}
