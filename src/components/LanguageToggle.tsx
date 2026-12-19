"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useSyncExternalStore } from "react";

interface LanguageToggleProps {
  children: ReactNode;
  currentLocale: "en" | "ar";
  activeSection?: string;
}

function getHash() {
  return typeof window !== "undefined" ? window.location.hash : "";
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

export function LanguageToggle({
  children,
  currentLocale,
  activeSection,
}: LanguageToggleProps) {
  const pathname = usePathname();
  const hashFromUrl = useSyncExternalStore(
    subscribe,
    getHash,
    () => "" // Server snapshot
  );

  const basePath =
    currentLocale === "en"
      ? `/ar${pathname === "/" ? "" : pathname}`
      : pathname.replace(/^\/ar/, "") || "/";

  // Prefer the active section detected by the navbar so scrolling keeps its place.
  const hash = activeSection || hashFromUrl;
  const href = `${basePath}${hash}`;

  return (
    <Link
      href={href}
      className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full px-2 py-1 text-sm font-medium text-current hover:bg-pine/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow md:px-3 md:py-2 md:text-base lg:text-lg"
    >
      {children}
    </Link>
  );
}
