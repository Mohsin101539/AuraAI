"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function MouseGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", updateMousePosition);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  if (typeof window === "undefined") return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 w-[600px] h-[600px] rounded-full"
      style={{
        background: "radial-gradient(circle, rgba(0,255,255,0.08) 0%, rgba(138,43,226,0.03) 40%, rgba(0,0,0,0) 70%)",
        zIndex: 0,
      }}
      animate={{
        x: mousePosition.x - 300,
        y: mousePosition.y - 300,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{
        type: "tween",
        ease: "backOut",
        duration: 0.5,
      }}
    />
  );
}
