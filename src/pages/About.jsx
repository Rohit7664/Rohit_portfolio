import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile.png";

const About = () => {
  const glows = [
    "-top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[100px]",
    "bottom-0 -right-10 w-[400px] h-[400px] opacity-15 blur-[140px] delay-300",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-20 blur-[100px]",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const handleViewWork = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleGetInTouch = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="min-h-screen w-full flex items-center justify-center relative bg-white dark:bg-black text-gray-900 dark:text-white overflow-hidden transition-colors duration-300"
    >
      {/* Animated Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        {glows.map((glow, index) => (
          <div
            key={index}
            className={`absolute ${glow} rounded-full bg-gradient-to-tr from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3, once: true }}
          className="flex flex-col gap-12 sm:gap-14 md:gap-16"
        >
          {/* Main Content Section */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 sm:gap-10 lg:gap-16">
            {/* Profile Image */}
            <motion.div
              variants={itemVariants}
              className="relative group flex-shrink-0"
            >
              <div className="relative w-[160px] h-[160px] sm:w-[180px] sm:h-[180px] md:w-[200px] md:h-[200px] lg:w-[220px] lg:h-[220px]">
                {/* Gradient Border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#302b63] via-[#00bf8f] to-[#1cd8d2] p-[3px] group-hover:p-[4px] transition-all duration-300">
                  <div className="w-full h-full rounded-2xl overflow-hidden bg-black">
                    <img
                      src={profile}
                      alt="Rohit Kumar"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500" />
              </div>
            </motion.div>

            {/* Text Content */}
            <div className="flex-1 flex flex-col gap-4 sm:gap-6 text-center md:text-left">
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] mb-2 sm:mb-3">
                  Rohit Kumar
                </h2>
                <p className="text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-white/90 font-semibold">
                  Full Stack Developer
                </p>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl"
              >
                I'm a passionate software developer with a strong background in
                web development. My expertise lies in creating dynamic and
                responsive user interfaces, and I'm always eager to take on new
                challenges.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center md:justify-start mt-2"
              >
                <button
                  onClick={handleViewWork}
                  className="relative px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold text-sm sm:text-base text-white overflow-hidden group hover:scale-105 active:scale-95 transition-transform duration-200 w-full sm:w-auto"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] transition-all duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">View My Work</span>
                </button>

                <button
                  onClick={handleGetInTouch}
                  className="relative px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold text-sm sm:text-base text-white border-2 border-[#00bf8f] hover:bg-[#00bf8f]/10 hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto"
                >
                  Get in Touch
                </button>
              </motion.div>
            </div>
          </div>

          {/* About Me Section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-4 sm:gap-6"
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#00bf8f] to-[#1cd8d2]">
              About Me
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base md:text-lg">
              <p>
                I'm a dedicated Full Stack Developer with a passion for building
                modern, scalable web applications. With expertise in both
                frontend and backend technologies, I create seamless digital
                experiences that combine beautiful design with powerful
                functionality.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
