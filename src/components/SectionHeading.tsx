import { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  centered?: boolean;
}

export function SectionHeading({
  children,
  as: Tag = "h2",
  className = "",
  centered = false,
}: SectionHeadingProps) {
  return (
    <Tag
      className={`text-3xl font-bold leading-tight tracking-tight text-pine md:text-4xl ${
        centered ? "text-center" : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
