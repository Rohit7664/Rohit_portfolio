import React, { useState, useEffect } from "react";
// import api from "../utils/api"; // Removed broken import
import { motion } from "framer-motion";

import javascript from "../assets/skills/javascript.png";
import mongodb from "../assets/skills/mongodb.png";
import mysql from "../assets/skills/mysql.png";
import nodejs from "../assets/skills/nodejs.png";
import reactIcon from "../assets/skills/react.png";
import springboot from "../assets/skills/springboot.png";
import java from "../assets/skills/java.png";

const Skills = () => {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );

  const skillsData = [
    { name: "Java", icon: { url: java } },
    { name: "ReactJS", icon: { url: reactIcon } },
    { name: "Node.js", icon: { url: nodejs } },
    { name: "Spring Boot", icon: { url: springboot } },
    { name: "MongoDB", icon: { url: mongodb } },
    { name: "MySQL", icon: { url: mysql } },
    { name: "JavaScript", icon: { url: javascript } },
  ];

  const [skills, setSkills] = useState(skillsData);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    // fetchSkills(); // Disabled for static data
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // const fetchSkills = async () => {
  //   try {
  //     const { data } = await api.get("/skills");
  //     setSkills(data);
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };

  const isMobile = windowWidth < 768;
  const radius = isMobile ? 100 : 180;
  const carouselHeight = isMobile ? "150px" : "220px";

  return (
    <section
      id="skills"
      className="w-full py-8 md:py-10 lg:py-12 flex flex-col items-center justify-center relative bg-white dark:bg-black text-gray-900 dark:text-white overflow-hidden transition-colors duration-300"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[300px] h-[300px] rounded-full bg-gradient-to-br from-[#1e3a8a] to-[#43e97b] opacity-20 blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-[300px] h-[300px] rounded-full bg-gradient-to-br from-[#1e3a8a] to-[#43e97b] opacity-20 blur-[100px] animate-pulse" />
      </div>

      <motion.h2
        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#1e3a8a] via-[#43e97b] to-[#1e3a8a] bg-[length:200%_auto] animate-gradient z-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        My Skills
      </motion.h2>

      <motion.div
        className="h-1 w-20 bg-gradient-to-r from-[#1e3a8a] to-[#43e97b] mt-3 mb-4 rounded-full"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />

      <motion.p
        className="text-white/70 text-sm sm:text-base md:text-lg font-light tracking-[0.2em] z-10 mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        Modern Application | Modern Technologies
      </motion.p>

      {/* 3D Rotating Carousel for Desktop & Marquee for Mobile */}
      <div className="w-full mt-4 flex justify-center">
        {isMobile ? (
          // Mobile: Infinite Horizontal Marquee
          <div className="relative w-full overflow-hidden py-6">
            <div className="flex w-max animate-marquee">
              {[...skills, ...skills].map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 mx-3 bg-white/80 dark:bg-white/5 backdrop-blur-md border border-gray-200 dark:border-white/10 px-4 py-2 rounded-full whitespace-nowrap shadow-sm dark:shadow-none"
                >
                  {skill.icon?.url && (
                    <img
                      src={skill.icon.url}
                      className="w-6 h-6 object-contain"
                      alt=""
                    />
                  )}
                  <span className="text-sm font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
            {/* Gradients for fade effect */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black to-transparent z-10" />
          </div>
        ) : (
          // Desktop: 3D Rotating Carousel
          skills.length > 0 && (
            <div
              className="relative w-full flex items-center justify-center [perspective:1000px] overflow-visible"
              style={{ height: carouselHeight }}
            >
              <motion.div
                className="relative w-full h-full flex items-center justify-center [transform-style:preserve-3d]"
                animate={{
                  rotateY: [0, -360],
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {skills.map((skill, index) => {
                  const angle = (index / skills.length) * 360;

                  return (
                    <motion.div
                      key={index}
                      className="absolute flex items-center gap-3 bg-white/80 dark:bg-white/5 backdrop-blur-md border border-gray-200 dark:border-white/10 px-6 py-3 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 hover:border-[#43e97b]/50 transition-all duration-300 group cursor-pointer shadow-sm dark:shadow-none"
                      style={{
                        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                        backfaceVisibility: "hidden",
                        boxShadow:
                          "0 0 15px rgba(67, 233, 123, 0.2), 0 0 30px rgba(30, 58, 138, 0.15)",
                      }}
                      whileHover={{
                        boxShadow:
                          "0 0 25px rgba(67, 233, 123, 0.5), 0 0 50px rgba(30, 58, 138, 0.3), 0 0 75px rgba(67, 233, 123, 0.2)",
                        scale: 1.05,
                      }}
                    >
                      {skill.icon?.url && (
                        <img
                          src={skill.icon.url}
                          className="w-8 h-8 object-contain drop-shadow-[0_0_8px_rgba(67,233,123,0.4)]"
                          alt=""
                        />
                      )}
                      <span className="text-lg font-medium tracking-wide whitespace-nowrap drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>

              <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black via-black/40 to-transparent pointer-events-none z-10" />
              <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black via-black/40 to-transparent pointer-events-none z-10" />
            </div>
          )
        )}
      </div>

      {/* All Skills Grid */}
      <motion.div
        className="relative z-10 mt-4 md:mt-6 w-full max-w-5xl mx-auto px-4 sm:px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {skills.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 bg-white/80 dark:bg-white/5 backdrop-blur-sm border border-gray-200 dark:border-white/10 px-5 py-3 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 hover:border-[#1e3a8a]/50 transition-all duration-300 group shadow-lg dark:shadow-none"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  boxShadow:
                    "0 0 20px rgba(30, 58, 138, 0.4), 0 0 40px rgba(67, 233, 123, 0.2)",
                  scale: 1.05,
                }}
                style={{
                  boxShadow: "0 0 10px rgba(30, 58, 138, 0.15)",
                }}
              >
                {skill.icon?.url && (
                  <img
                    src={skill.icon.url}
                    className="w-6 h-6 object-contain drop-shadow-[0_0_6px_rgba(30,58,138,0.5)]"
                    alt=""
                  />
                )}
                <span className="text-base font-medium drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-10">
            No skills found. Please check your connection or add skills from the
            admin dashboard.
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default Skills;
