"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

interface HeroSlideshowProps {
  photos: string[];
  interval?: number;
}

export function HeroSlideshow({
  photos,
  interval = 3000,
}: HeroSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<Set<number>>(new Set());
  const [isFading, setIsFading] = useState(false);
  const reduceMotion = useReducedMotion();

  const preloadIndices =
    photos.length > 1
      ? [
          (currentIndex + 1) % photos.length,
          (currentIndex + 2) % photos.length,
        ]
      : [];

  const advance = useCallback(() => {
    if (photos.length <= 1 || isFading) return;
    const target = (currentIndex + 1) % photos.length;
    setIncomingIndex(target);
    setIsFading(false);
    if (loaded.has(target)) {
      setIsFading(true);
    }
  }, [photos.length, currentIndex, isFading, loaded]);

  useEffect(() => {
    if (photos.length <= 1 || reduceMotion) return;
    const timer = setInterval(advance, interval);
    return () => clearInterval(timer);
  }, [photos.length, interval, reduceMotion, advance]);

  const handleLoad = (idx: number) => {
    setLoaded((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
    if (incomingIndex === idx) {
      setIsFading(true);
    }
  };

  const handleAnimationComplete = () => {
    if (incomingIndex !== null) {
      setCurrentIndex(incomingIndex);
      setIncomingIndex(null);
      setIsFading(false);
    }
  };

  if (photos.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden bg-pine">
      {/* Current photo (bottom layer) */}
      <motion.div
        initial={{ scale: 1 }}
        animate={reduceMotion ? { scale: 1 } : { scale: 1.04 }}
        transition={{ duration: interval / 1000, ease: "linear" }}
        className="absolute inset-0"
      >
        <Image
          src={photos[currentIndex]}
          alt=""
          fill
          sizes="100vw"
          quality={75}
          priority
          className="object-cover"
          onLoad={() => handleLoad(currentIndex)}
        />
      </motion.div>

      {/* Incoming photo (top layer) — fades in on top of the current one */}
      {incomingIndex !== null && (
        <motion.div
          key={`incoming-${incomingIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: isFading ? 1 : 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          onAnimationComplete={
            isFading ? handleAnimationComplete : undefined
          }
          className="absolute inset-0"
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={reduceMotion ? { scale: 1 } : { scale: 1.04 }}
            transition={{ duration: interval / 1000, ease: "linear" }}
            className="absolute inset-0"
          >
            <Image
              src={photos[incomingIndex]}
              alt=""
              fill
              sizes="100vw"
              quality={75}
              className="object-cover"
              onLoad={() => handleLoad(incomingIndex)}
            />
          </motion.div>
        </motion.div>
      )}

      {/* Preload the next one or two slides in the background */}
      {preloadIndices.map((idx) => (
        <Image
          key={`preload-${photos[idx]}`}
          src={photos[idx]}
          alt=""
          fill
          sizes="100vw"
          quality={75}
          loading="eager"
          className="pointer-events-none absolute inset-0 opacity-0"
          onLoad={() => handleLoad(idx)}
        />
      ))}

      {/* Dark gradient for readable text */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-pine/60 via-pine/30 to-pine/70"
        aria-hidden="true"
      />
    </div>
  );
}
