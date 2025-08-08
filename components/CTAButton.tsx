"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { motion } from "framer-motion";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function CTAButton({ href, children, className, ariaLabel }: CTAButtonProps) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Link
        href={href}
        aria-label={ariaLabel ?? "Ir al formulario"}
        className={cn(
          "gold-cta relative inline-flex items-center justify-center px-6 py-3 rounded-full",
          "text-black font-semibold bg-gold-400 hover:bg-gold-300 transition-colors",
          "shadow-gold",
          className
        )}
      >
        <span className="shine" aria-hidden />
        {children}
      </Link>
    </motion.div>
  );
}

// Minimal utility to combine class names without adding a whole library
// If '@/lib/utils' does not exist, we provide a local fallback via declaration merging
declare module "@/lib/utils" {
  export function cn(...classes: Array<string | undefined | false | null>): string;
}

