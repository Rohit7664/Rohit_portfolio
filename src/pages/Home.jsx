import React, { useEffect, useMemo, useState } from "react";
import ParticlesBackground from "../Components/ParticlesBackground";
import IntroAnimation from "../Components/IntroAnimation";
import { hover, motion, scale } from "framer-motion";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import avator from "../assets/avator.png";

const socialLinks = [
  {
    Icon: FaInstagram,
    label: "Instagram",
    url: "https://instagram.com/rohit_kumar_0707",
  },
  {
    Icon: FaLinkedin,
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/rohit-kumar-0707/",
  },
  { Icon: FaGithub, label: "GitHub", url: "https://github.com/Rohit7664" },
];

const glowColors = {
  initial: { scale: 1, y: 0, filter: "drop-shadow(0 0 0 rgba(0, 0, 0, 0))" },
  hover: {
    scale: 1.2,
    y: -3,
    filter:
      "drop-shadow(0 0 8px rgba(13, 88, 204, 0.9)) drop-shadow(0 0 18px rgba(16, 185, 129, 0.9))",
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },
  tap: { scale: 0.95, y: 0, transition: { duration: 0.08 } },
};

const Home = () => {
  const [showIntro, setShowIntro] = useState(true);

  const roles = useMemo(
    () => ["MERN Stack Developer", "Backend Developer", "Software Developer"],
    [],
  );

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // useEffect(() => {
  //   const current = roles[index];
  //   const timeout = setTimeout(() => {
  //     if(!deleting && subIndex < current.length) {
  //       setSubIndex(subIndex + 1);
  //     }
  //     else if(!deleting && subIndex === current.length) setTimeout(() => setDeleting(true), 1200);
  //   }, 100);

  useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(
      () => {
        if (deleting && subIndex > 0) {
          setSubIndex(subIndex - 1);
        } else if (deleting && subIndex === 0) {
          setDeleting(false);
          setIndex((index + 1) % roles.length);
        } else if (!deleting && subIndex < current.length) {
          setSubIndex(subIndex + 1);
        } else if (!deleting && subIndex === current.length) {
          setTimeout(() => setDeleting(true), 1200);
        }
      },
      deleting ? 50 : 100,
    );

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, roles]);

  return (
    <>
      {showIntro && <IntroAnimation onFinish={() => setShowIntro(false)} />}

      <section
        className="w-full h-screen relative bg-white dark:bg-black overflow-hidden transition-colors duration-300"
        id="home"
        style={{ display: showIntro ? "none" : "block" }}
      >
        <ParticlesBackground />

        <div className="absolute inset-0">
          <div
            className="
            absolute -top-32 -left-32
            w-[70vw] sm:w-[50vw] md:w-[40vw]
            h-[70vw] sm:h-[50vw] md:h-[40vw]
            max-w-[500px] max-h-[500px]
            rounded-full
            bg-gradient-to-tr from-[#302b63] via-[#00bf8f] to-[#1cd8d2]
            opacity-30 sm:opacity-20 md:opacity-10
            blur-[100px] sm:blur-[130px] md:blur-[150px]
            animate-pulse
          "
          />
        </div>
        <div
          className="
            absolute bottom-0 right-0
            w-[70vw] sm:w-[50vw] md:w-[40vw]
            h-[70vw] sm:h-[50vw] md:h-[40vw]
            max-w-[500px] max-h-[500px]
            rounded-full
            bg-gradient-to-tr from-[#302b63] via-[#00bf8f] to-[#1cd8d2]
            opacity-30 sm:opacity-20 md:opacity-10
            blur-[100px] sm:blur-[130px] md:blur-[150px]
            animate-pulse
          "
        ></div>

        <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center h-full text-center lg:text-left relative">
            <div className="w-full lg:pr-24 mx-auto max-w-[48rem]">
              <motion.div
                className="mb-3 text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold text-gray-800 dark:text-white tracking-wide min-h-[1.6em]"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                duration={0.6}
              >
                <span>
                  {roles[index].substring(0, subIndex)}
                  <span className="blinking-cursor">|</span>
                </span>

                <span
                  className="inline-block w-[2px] ml-1 bg-gray-900 dark:bg-white animate-pulse align-middle"
                  style={{ height: "1em" }}
                ></span>
              </motion.div>

              <motion.h1
                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] drop-shadow-lg"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                Hello, I'm
                <br />
                <span className="text-gray-900 dark:text-white font-bold text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl lg:whitespace-nowrap transition-colors duration-300">
                  Rohit Kumar
                </span>
              </motion.h1>
              <motion.p
                className="mt-6 text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                I'm a passionate Full-Stack Developer specializing in React for
                building dynamic user interfaces, Node.js for scalable backend
                services, and Spring Boot for robust, enterprise-grade APIs. I
                enjoy creating performant, secure, and maintainable applications
                end-to-end. Let's create something amazing together...!
              </motion.p>

              <motion.div
                className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4 md:gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <a
                  href="#projects"
                  className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-medium text-base sm:text-lg text-white bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] hover:from-[#00bf8f] hover:to-[#1cd8d2] shadow-lg hover:scale-105 transition-all text-center"
                >
                  View My Work
                </a>
                <a
                  href="/Resume.pdf"
                  download={true}
                  className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-medium text-base sm:text-lg text-white bg-gray-900 hover:bg-black dark:text-black dark:bg-white dark:hover:bg-gray-200 shadow-lg hover:scale-105 transition-all text-center"
                >
                  My Resume
                </a>
              </motion.div>

              <div className="mt-8 sm:mt-10 flex justify-center gap-4 sm:gap-5 text-xl sm:text-2xl md:text-3xl lg:justify-start">
                {socialLinks.map(({ Icon, label, url }) => (
                  <motion.a
                    key={label}
                    href={url}
                    target="_blank"
                    aria-label={label}
                    rel="noopener noreferrer"
                    variants={glowColors}
                    initial="initial"
                    whileHover="hover"
                    whileTap="tap"
                    className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                  >
                    <Icon className="w-8 h-8" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative hidden lg:flex items-center justify-end h-full overflow-visible">
            <div
              className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
              style={{
                right: "10px",
                width: "min(15vw, 300px)",
                height: "min(20vw, 300px)",
                borderRadius: "50%",
                filter: "blur(20px)",
                opacity: "0.32",
                background:
                  "conic-gradient(from 0deg, #1cd8d2, #00bf8f, #302b63, #1cd8d2)",
              }}
            />

            <motion.img
              src={avator}
              alt="Rohit Kumar"
              className="object-contain select-none pointer-events-none"
              style={{
                width: "min(30vw, 600px)",
                maxHeight: "90vh",
              }}
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
