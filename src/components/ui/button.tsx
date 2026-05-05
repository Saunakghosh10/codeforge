import Link from "next/link";
import { type ComponentPropsWithoutRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full border text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4fa2]/60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-[#ff4fa2] bg-[#ff4fa2] text-white shadow-[0_18px_60px_rgba(255,79,162,0.3)] hover:-translate-y-0.5 hover:bg-[#ff2d93]",
  secondary:
    "border-white/12 bg-white/[0.04] text-white hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]",
  ghost:
    "border-transparent bg-transparent text-white/70 hover:text-white",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-5",
  lg: "h-14 px-7 text-base",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
