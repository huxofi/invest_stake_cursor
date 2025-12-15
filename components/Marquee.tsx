"use client";

import { motion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
}

export default function Marquee({
  items,
  direction = "left",
  speed = 50,
}: MarqueeProps) {
  const duplicatedItems = [...items, ...items];

  return (
    <div className="overflow-hidden whitespace-nowrap py-4">
      <motion.div
        className="flex"
        animate={{
          x: direction === "left" ? "-50%" : "50%",
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div key={index} className="px-8 text-sm font-medium text-gray-600">
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

