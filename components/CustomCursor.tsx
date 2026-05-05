"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-5 h-5 bg-purple-500 rounded-full pointer-events-none z-9999 mix-blend-difference hidden md:block"
      animate={{ x: mousePos.x - 10, y: mousePos.y - 10 }}
      transition={{ type: "spring", damping: 25, stiffness: 300, mass: 0.5 }}
    />
  );
};

export default CustomCursor;