import React, { useState, useEffect, useCallback, useRef } from "react";
import { FiMenu } from "react-icons/fi";
import OverlayMenu from "./OverlayMenu";
import RotatingLogo from "./RotatingLogo";

import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [forceVisible, setForceVisible] = useState(false);

  const lastScrollY = useRef(0);
  const timerId = useRef(null);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const homeSection = document.getElementById("home");
    if (!homeSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setForceVisible(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(homeSection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (forceVisible) {
        setVisible(true);
        return;
      }

      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current) {
        setVisible(false);
      } else {
        setVisible(true);

        if (timerId.current) clearTimeout(timerId.current);
        timerId.current = setTimeout(() => {
          setVisible(false);
        }, 3000);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerId.current) clearTimeout(timerId.current);
    };
  }, [forceVisible]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50
          transition-transform duration-300
          ${visible ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <RotatingLogo />
            <div className="hidden sm:block">
              <div className="flex text-xl sm:text-2xl font-bold">
                {["R", "O", "H", "I", "T"].map((letter, index) => (
                  <span
                    key={index}
                    className="letter-animate"
                    style={{
                      animationDelay: `${index * 0.1}s`,
                      background: "linear-gradient(135deg, #ec4899, #3b82f6)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      display: "inline-block",
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="block lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <button
              onClick={openMenu}
              aria-label="Open menu"
              className="text-white text-2xl sm:text-3xl hover:text-pink-500 transition-colors"
            >
              <FiMenu />
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleTheme}
              className="bg-white/10 backdrop-blur-sm border border-white/20
                dark:text-white text-gray-800 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-medium shadow-lg text-sm sm:text-base
                hover:bg-white/20 transition-all flex items-center gap-2"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
              <span className="hidden sm:inline">
                {theme === "dark" ? "Light" : "Dark"}
              </span>
            </button>
            <a
              href="#contact"
              className="bg-gradient-to-r from-pink-500 to-blue-500
                text-white px-4 py-1.5 sm:px-5 sm:py-2 rounded-full font-medium shadow-lg text-sm sm:text-base
                hover:opacity-90 transition-opacity"
            >
              Reach out
            </a>
          </div>
        </div>
      </nav>

      <OverlayMenu isOpen={menuOpen} onClose={closeMenu} />
    </>
  );
};

export default Navbar;
