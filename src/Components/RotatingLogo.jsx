import React from "react";
import { motion } from "framer-motion";

const RotatingLogo = () => {
  return (
    <motion.div
      className="relative w-12 h-12 flex items-center justify-center cursor-pointer group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Outer Rotating Ring */}
      <motion.div
        className="absolute inset-0 rounded-xl border-2 border-transparent border-t-cyan-500 border-l-emerald-500 opacity-80"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Inner Rotating Ring (Reverse) */}
      <motion.div
        className="absolute inset-1 rounded-lg border-2 border-transparent border-b-purple-500 border-r-pink-500 opacity-80"
        animate={{ rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      {/* Center Stylized "R" Logo */}
      <svg
        viewBox="0 0 100 100"
        className="w-8 h-8 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" /> {/* Cyan */}
            <stop offset="100%" stopColor="#10b981" /> {/* Emerald */}
          </linearGradient>
        </defs>

        {/* Main R Shape */}
        <path
          d="M 30 20 L 30 80 M 30 20 L 60 20 C 80 20 80 50 60 50 L 30 50 M 60 50 L 80 80"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Hover Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

export default RotatingLogo;
