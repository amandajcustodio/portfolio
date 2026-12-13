"use client";

import { motion, type HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  from?: "bottom" | "left" | "right";
};

const offsets = { bottom: { y: 40 }, left: { x: -60 }, right: { x: 60 } };

export default function Reveal({ delay = 0, from = "bottom", ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}
