"use client";

import type * as React from "react";

import type { SimpleIcon as SimpleIconType } from "simple-icons";

import { cn } from "@/lib/utils";

type SimpleIconProps = {
  icon: SimpleIconType;
  className?: string;
} & React.SVGProps<SVGSVGElement>;

export function SimpleIcon({ icon, className, ...props }: SimpleIconProps) {
  const { title, path } = icon;

  return (
    <svg
      aria-hidden="false"
      aria-label={title}
      className={cn("size-5 fill-foreground", className)}
      focusable="false"
      viewBox="0 0 24 24"
      {...props}
    >
      <title>{title}</title>
      <path d={path} />
    </svg>
  );
}
