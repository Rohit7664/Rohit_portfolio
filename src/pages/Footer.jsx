import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const socialLinks = [
  {
    Icon: FaInstagram,
    label: "Instagram",
    url: "https://www.instagram.com/rrohiit10/",
  },
  {
    Icon: FaLinkedin,
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/rohitkumar7664/",
  },
];

const Footer = () => {
  return (
    <footer className="relative bg-gray-50 dark:bg-[#030014] border-t border-gray-200 dark:border-white/10 pt-12 sm:pt-14 md:pt-16 pb-6 sm:pb-7 md:pb-8 px-4 overflow-hidden transition-colors duration-300">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-[#1cd8d2]/50 to-transparent" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#00bf8f]/10 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
        {/* Name/Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 sm:mb-7 md:mb-8"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f]">
            Rohit Kumar
          </h2>
        </motion.div>

        {/* GitHub Button */}
        <motion.a
          href="https://github.com/Rohit7664"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 20px rgba(28, 216, 210, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 sm:gap-3 px-6 py-2.5 sm:px-8 sm:py-3 bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full text-gray-900 dark:text-white font-medium text-sm sm:text-base hover:bg-gray-100 dark:hover:bg-white/10 transition-colors mb-8 sm:mb-9 md:mb-10 group shadow-lg dark:shadow-none"
        >
          <FaGithub className="text-xl sm:text-2xl text-gray-700 dark:text-white group-hover:text-[#1cd8d2] transition-colors" />
          <span>Follow on GitHub</span>
        </motion.a>

        {/* Social Icons */}
        <div className="flex gap-5 sm:gap-6 mb-10 sm:mb-11 md:mb-12">
          {socialLinks.map(({ Icon, label, url }) => (
            <motion.a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              whileHover={{ y: -5, color: "#1cd8d2" }}
              viewport={{ once: true }}
              className="text-gray-600 dark:text-gray-400 text-xl sm:text-2xl transition-colors hover:text-[#1cd8d2] dark:hover:text-[#1cd8d2]"
            >
              <Icon />
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 pt-6 sm:pt-7 md:pt-8 border-t border-gray-200 dark:border-white/5 text-gray-500 dark:text-gray-500 text-xs sm:text-sm text-center md:text-left">
          <p>© {new Date().getFullYear()} Rohi Kumar. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Built with <span className="text-red-500">❤️</span> using MERN &
            Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
