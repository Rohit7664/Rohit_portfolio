import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import { FiX, FiSun, FiMoon } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const MENU_ANIMATION_DURATION = 300;

const MENU_ITEMS = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Testimonials",
  "Contact",
];

const OverlayMenu = ({ isOpen = false, onClose }) => {
  const { theme, toggleTheme } = useTheme();
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [origin, setOrigin] = useState("50% 8%");

  /* -------------------- Set clip-path origin -------------------- */
  useLayoutEffect(() => {
    const updateOrigin = () => {
      const isMobile = window.innerWidth < 1024;
      setOrigin(isMobile ? "95% 8%" : "50% 8%");
    };

    updateOrigin();
    window.addEventListener("resize", updateOrigin);
    return () => window.removeEventListener("resize", updateOrigin);
  }, []);

  /* -------------------- ESC key close -------------------- */
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  /* -------------------- Lock body scroll -------------------- */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  /* -------------------- Focus management -------------------- */
  useEffect(() => {
    if (isOpen) closeBtnRef.current?.focus();
  }, [isOpen]);

  /* -------------------- Handlers -------------------- */
  const handleOverlayClick = useCallback(
    (e) => {
      if (e.target === overlayRef.current) onClose?.();
    },
    [onClose]
  );

  const handleMenuClick = useCallback(
    (e, item) => {
      e.preventDefault();
      onClose?.();

      setTimeout(() => {
        document
          .getElementById(item.toLowerCase())
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, MENU_ANIMATION_DURATION);
    },
    [onClose]
  );

  /* -------------------- Render -------------------- */
  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key="overlay-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          style={{ backgroundColor: "rgba(0,0,0,0.97)" }}
          onClick={handleOverlayClick}
        >
          {/* Close Button */}
          <button
            ref={closeBtnRef}
            onClick={onClose}
            aria-label="Close menu"
            className="absolute top-6 right-6 z-50 p-2
              text-white text-3xl
              hover:text-pink-500
              focus:outline-none focus:ring-2 focus:ring-pink-500
              transition-colors duration-200"
          >
            <FiX />
          </button>

          {/* Theme Toggle Icon (Mobile) */}
          <button
            onClick={toggleTheme}
            className="absolute top-6 left-6 z-50 p-2
              text-white text-3xl
              hover:text-yellow-400
              transition-colors duration-200"
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>

          {/* Menu Items */}
          <ul className="relative z-10 flex flex-col items-center justify-center space-y-4">
            {MENU_ITEMS.filter((item) => item !== "Testimonials").map(
              (item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 40 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  className="overflow-hidden"
                >
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => handleMenuClick(e, item)}
                    className="group relative block text-center p-2"
                  >
                    <span
                      className="block text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-500 dark:to-gray-700 
                    group-hover:from-[#1cd8d2] group-hover:to-[#00bf8f] transition-all duration-500 ease-in-out
                    group-hover:scale-110 group-hover:tracking-wider"
                    >
                      {item}
                    </span>
                    <span
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] 
                    group-hover:w-full transition-all duration-500 ease-in-out rounded-full"
                    />
                    <span
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl md:text-8xl font-black text-black/5 dark:text-white/5 
                    group-hover:text-black/10 dark:group-hover:text-white/10 scale-150 pointer-events-none transition-all duration-500"
                    >
                      {`0${index + 1}`}
                    </span>
                  </a>
                </motion.li>
              )
            )}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OverlayMenu;
