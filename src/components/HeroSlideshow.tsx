"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

interface HeroSlideshowProps {
  photos: string[];
  interval?: number;
}

export function HeroSlideshow({
  photos,
  interval = 3000,
}: HeroSlideshowProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (photos.length <= 1 || reduceMotion) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
    }, interval);
    return () => clearInterval(timer);
  }, [photos.length, interval, reduceMotion]);

  if (photos.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden bg-pine">
      <AnimatePresence mode="sync">
        <motion.div
          key={photos[index]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={reduceMotion ? { scale: 1 } : { scale: 1.04 }}
            transition={{ duration: interval / 1000, ease: "linear" }}
            className="absolute inset-0"
          >
            <Image
              src={photos[index]}
              alt=""
              fill
              sizes="100vw"
              priority={index === 0}
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient for readable text */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-pine/60 via-pine/30 to-pine/70"
        aria-hidden="true"
      />
    </div>
  );
}
