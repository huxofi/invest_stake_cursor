"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export default function Button({
  children,
  variant = "primary",
  onClick,
  className = "",
  type = "button",
}: ButtonProps) {
  const baseClasses = "px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-200";
  const variantClasses =
    variant === "primary"
      ? "bg-[#00d09c] text-white hover:bg-[#00b88a] shadow-lg hover:shadow-xl"
      : "bg-transparent text-[#0f172a] border-2 border-[#0f172a] hover:bg-[#0f172a] hover:text-white";

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </motion.button>
  );
}

