import { ReactNode } from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  external?: boolean;
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-glow text-pine hover:bg-glow/90 focus-visible:bg-glow/90",
  outline: "border border-current text-current hover:bg-pine/5",
  ghost: "text-current hover:bg-pine/5",
};

export function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className = "",
  ariaLabel,
  external,
}: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
