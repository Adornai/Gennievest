"use client";

import { motion } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={isDark ? "Switch to Warm Ivory Mode" : "Switch to Nocturnal Emerald Mode"}
      className={`relative flex h-10 w-[84px] shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors duration-500 ${
        isDark
          ? "border border-white/15 bg-[#02140E]/85 shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)]"
          : "border border-white/20 bg-[#032B20]/65 shadow-[inset_0_2px_6px_rgba(2,20,14,0.65)]"
      }`}
    >
      {/* Pure GPU-Accelerated Sliding Pill Thumb (Zero layout jitter) */}
      <motion.div
        initial={false}
        animate={{ x: isDark ? 40 : 0 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 26,
          mass: 0.8,
        }}
        className={`pointer-events-none relative z-10 h-8 w-9 rounded-full transition-colors duration-500 ${
          isDark
            ? "border border-champagne/35 bg-gradient-to-b from-[#0C4A38] to-[#04241B] shadow-[0_2px_10px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.2)]"
            : "border border-white/80 bg-gradient-to-b from-[#FFFFFF] to-[#F7F4EA] shadow-[0_2px_10px_rgba(3,43,32,0.35),inset_0_1px_1px_rgba(255,255,255,1)]"
        }`}
      />

      {/* Fixed Sun & Moon Icons */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-between px-3">
        {/* Left: Sun Icon */}
        <motion.span
          initial={false}
          animate={{
            scale: isDark ? 0.85 : 1,
            rotate: isDark ? -45 : 0,
            color: isDark ? "rgba(247, 244, 234, 0.45)" : "#075B43",
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          <Sun size={16} strokeWidth={2.3} />
        </motion.span>

        {/* Right: Moon Icon */}
        <motion.span
          initial={false}
          animate={{
            scale: isDark ? 1 : 0.85,
            rotate: isDark ? 0 : 30,
            color: isDark ? "#D6B46C" : "rgba(247, 244, 234, 0.55)",
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          <Moon size={15} strokeWidth={2.3} />
        </motion.span>
      </div>
    </button>
  );
}