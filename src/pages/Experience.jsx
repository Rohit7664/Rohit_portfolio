import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  Code2,
  Globe,
  Server,
  Database,
  Layers,
} from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "PG-DAC Course",
      company: "C-DAC (Centre for Development of Advanced Computing)",
      duration: "Aug 2025 - Feb 2026",
      description:
        "Pursuing Post Graduate Diploma in Advanced Computing, specializing in full-stack development, software engineering principles, and emerging technologies.",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "blue",
      details: [
        "Java Programming",
        "Spring Boot",
        "Web Technologies",
        "Database Management",
        "Software Development Methodologies",
      ],
    },
    {
      title: "Full Stack Developer (Expertise)",
      company: "MERN Stack Projects",
      duration: "Ongoing",
      description:
        "Developed multiple high-performance web applications using MongoDB, Express.js, React, and Node.js., Spring Boot. Focused on scalable architecture and premium user experiences.",
      icon: <Layers className="w-6 h-6" />,
      color: "emerald",
      details: [
        "Frontend Optimization",
        "RESTful API Design",
        "Authentication & Security",
        "State Management (Redux/Context)",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-8 sm:py-10 md:py-12 bg-white dark:bg-black text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-300"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px] animate-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-14 md:mb-16">
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400 bg-[length:200%_auto] animate-gradient"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            My Journey
          </motion.h2>
          <motion.div
            className="h-1 w-20 sm:w-24 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto mt-4 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <motion.p
            className="text-gray-600 dark:text-gray-400 mt-4 sm:mt-6 text-base sm:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            A timeline of my professional growth, academic excellence, and
            technical expertise.
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-px bg-gradient-to-b from-blue-500/20 via-emerald-500/50 to-blue-500/20" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`relative flex items-center justify-between mb-12 md:mb-16 ${
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
              } flex-col md:flex-row`}
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-black border-2 border-emerald-500/50 flex items-center justify-center z-20 shadow-[0_0_20px_rgba(16,185,129,0.3)] group-hover:border-emerald-400 transition-colors">
                <div className="text-emerald-400">{exp.icon}</div>
              </div>

              {/* Content Card */}
              <div
                className={`w-full md:w-[45%] pl-12 md:pl-0 ${
                  index % 2 === 0 ? "md:text-left" : "md:text-right"
                }`}
              >
                <div className="group relative bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 p-4 sm:p-5 md:p-6 rounded-3xl hover:border-emerald-500/50 transition-all duration-500 shadow-xl overflow-hidden">
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -z-10 group-hover:bg-emerald-500/10 transition-colors" />

                  <div
                    className={`flex flex-col ${
                      index % 2 === 0 ? "md:items-start" : "md:items-end"
                    } items-start`}
                  >
                    <div className="flex items-center gap-2 mb-2 text-emerald-400 font-medium">
                      <Calendar className="w-4 h-4" />
                      <span className="text-xs sm:text-sm tracking-wide">
                        {exp.duration}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                      {exp.title}
                    </h3>

                    <p className="text-blue-400 font-medium mb-3 sm:mb-4 flex items-center gap-2 text-sm sm:text-base">
                      <Briefcase className="w-4 h-4" />
                      {exp.company}
                    </p>

                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                      {exp.description}
                    </p>

                    <div
                      className={`flex flex-wrap gap-2 ${
                        index % 2 === 0
                          ? "justify-start"
                          : "md:justify-end justify-start"
                      }`}
                    >
                      {exp.details.map((detail, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider rounded-full bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 group-hover:border-emerald-500/30 transition-all"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-sm transition-opacity pointer-events-none" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
