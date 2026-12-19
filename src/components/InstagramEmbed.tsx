"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

interface InstagramEmbedProps {
  url?: string;
  locale?: "en" | "ar";
  className?: string;
}

export function InstagramEmbed({ url, locale = "en", className = "" }: InstagramEmbedProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isNearViewport = useInView(wrapperRef, {
    once: true,
    margin: "200px",
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!isNearViewport || !url) return;

    const existingScript = document.querySelector(
      "script[src=\"https://www.instagram.com/embed.js\"]"
    );

    const processEmbeds = () => {
      const win = window as unknown as {
        instgrm?: { Embeds: { process: () => void } };
      };
      if (typeof window !== "undefined" && win.instgrm?.Embeds) {
        win.instgrm.Embeds.process();
        setLoaded(true);
      }
    };

    if (existingScript) {
      processEmbeds();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = processEmbeds;
    document.body.appendChild(script);
  }, [isNearViewport, url]);

  useEffect(() => {
    if (!isNearViewport || !url) return;

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const title = locale === "en" ? "Instagram post" : "منشور إنستغرام";

    const addTitles = () => {
      wrapper.querySelectorAll("iframe").forEach((iframe) => {
        if (!iframe.hasAttribute("title")) {
          iframe.setAttribute("title", title);
        }
      });
    };

    addTitles();

    const observer = new MutationObserver(() => {
      addTitles();
    });

    observer.observe(wrapper, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [isNearViewport, url, locale]);

  if (!url) {
    return (
      <div
        className={`flex aspect-square items-center justify-center rounded-xl bg-moss text-sand ${className}`}
      >
        <span className="text-sm opacity-80">Instagram</span>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={`relative min-h-[400px] ${className}`}>
      {!isNearViewport && (
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-pine/5">
          <span className="text-sm text-pine/60">Instagram</span>
        </div>
      )}
      {isNearViewport && (
        <>
          {!loaded && (
            <div className="absolute inset-0 animate-pulse rounded-xl bg-pine/10" />
          )}
          <blockquote
            className="instagram-media"
            data-instgrm-captioned
            data-instgrm-permalink={url}
            data-instgrm-version="14"
            style={{
              background: "#FFF",
              border: 0,
              borderRadius: "3px",
              boxShadow: "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
              margin: "1px",
              maxWidth: "540px",
              minWidth: "326px",
              padding: 0,
              width: "calc(100% - 2px)",
            }}
          >
            <a href={url} target="_blank" rel="noopener noreferrer">
              View this post on Instagram
            </a>
          </blockquote>
        </>
      )}
    </div>
  );
}
