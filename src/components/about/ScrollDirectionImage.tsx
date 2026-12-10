"use client";

import Image, { type ImageProps } from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type ScrollDirectionImageProps = Omit<ImageProps, "className"> & {
  frameClassName: string;
  imageClassName?: string;
};

export function ScrollDirectionImage({
  frameClassName,
  imageClassName,
  ...imageProps
}: ScrollDirectionImageProps) {
  const [direction, setDirection] = useState<"up" | "down" | null>(null);
  const previousY = useRef(0);

  useEffect(() => {
    previousY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const difference = currentY - previousY.current;

      if (Math.abs(difference) > 2) {
        setDirection(difference > 0 ? "down" : "up");
        previousY.current = currentY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scale = direction === "up" ? 1.04 : direction === "down" ? 0.97 : 1;

  return (
    <motion.div
      className={frameClassName}
      animate={{ scale }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
    >
      <Image {...imageProps} className={imageClassName} />
    </motion.div>
  );
}
