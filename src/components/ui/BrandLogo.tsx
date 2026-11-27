"use client";

import Image from "next/image";

interface BrandLogoProps {
  variant?: "full" | "text" | "mark";
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}

const OFFICIAL_LOGO_PATH =
  "/assets/aistudio/file_0000000092e481f4867877fc2b248ce2_4c988e81.png";

export default function BrandLogo({
  variant = "full",
  size = "md",
  inverted = false,
  className = "",
}: BrandLogoProps) {
  const markSizeClass = {
    sm: "h-8 w-8",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  }[size];

  const markPx = {
    sm: 32,
    md: 36,
    lg: 44,
  }[size];

  const textDimensions = {
    sm: "text-base",
    md: "text-lg md:text-xl",
    lg: "text-2xl",
  }[size];

  const textColor = inverted
    ? "text-[var(--accent-foreground)]"
    : "text-[var(--foreground)]";

  return (
    <span
      className={`inline-flex items-center gap-2.5 font-heading font-bold tracking-tight select-none ${className}`}
      dir="ltr"
    >
      {variant !== "text" && (
        <span
          className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[#08090B] shadow-xs ${markSizeClass}`}
        >
          <Image
            src={OFFICIAL_LOGO_PATH}
            alt="Moh Dev official emblem"
            width={markPx}
            height={markPx}
            priority
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </span>
      )}

      {variant !== "mark" && (
        <span
          className={`${textDimensions} ${textColor} leading-none font-extrabold`}
        >
          Moh<span className="text-[var(--accent)]">.</span>Dev
        </span>
      )}
    </span>
  );
}
