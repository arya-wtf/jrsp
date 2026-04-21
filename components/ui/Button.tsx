"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<typeof motion.button> & {
  variant?: "solid" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
};

export function Button({
  variant = "solid",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-body font-medium tracking-wide transition-all duration-300 cursor-pointer select-none";

  const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-7 py-3.5 text-[15px]",
    lg: "px-9 py-4 text-base",
  };

  const variants = {
    solid:
      "bg-forest text-linen hover:bg-forest-deep rounded-[6px]",
    ghost:
      "bg-transparent text-linen border border-linen/50 hover:border-linen hover:bg-linen/10 rounded-[6px]",
    outline:
      "bg-transparent text-forest border border-forest hover:bg-forest hover:text-linen rounded-[6px]",
  };

  const classes = cn(base, sizes[size], variants[variant], className);

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
