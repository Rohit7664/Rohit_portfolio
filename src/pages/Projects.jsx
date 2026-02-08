import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

import autoHub from "../assets/autoHub.png";
import autoHubMob from "../assets/autoHub_mob.png";
import bookStore from "../assets/book_store.png";
import bookStoreMob from "../assets/book_store_mob.png";
import movieApp from "../assets/movie-application.png";
import movieAppMob from "../assets/movie-application-mob.png";

const Projects = () => {
  const projectsData = [
    {
      title: "AutoHub",
      description:
        "A comprehensive platform for automotive services and management, streamlining vehicle maintenance and customer interactions.",
      image: { url: autoHub },
      mobileImage: { url: autoHubMob },
      githubUrl: "https://github.com/Rohit7664/AutoHub", 
      liveUrl: "https://github.com/Rohit7664/AutoHub", 
    },
    {
      title: "Book-Store",
      description:
        "An online bookstore application offering a seamless browsing and purchasing experience for book lovers.",
      image: { url: bookStore },
      mobileImage: { url: bookStoreMob },
      githubUrl: "https://github.com/Rohit7664/book-store-management", // Placeholder
      liveUrl: "books-store-management.netlify.app/", // Placeholder
    },
    {
      title: "Movie Application",
      description:
        "A dynamic movie discovery application allowing users to search, view details, and explore a vast collection of movies.",
      image: { url: movieApp },
      mobileImage: { url: movieAppMob },
      githubUrl: "https://github.com/Rohit7664/movies-app", 
      liveUrl: "relaxed-genie-657dcc.netlify.app/",
    },
  ];

  const [projects, setProjects] = useState(projectsData);

  return (
    <section
      id="projects"
      className="py-8 sm:py-10 md:py-12 bg-white dark:bg-black text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-300"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px] animate-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-14 md:mb-16">
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400 bg-[length:200%_auto] animate-gradient"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            My Work
          </motion.h2>
          <motion.div
            className="h-1 w-20 sm:w-24 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto mt-4 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </div>

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 md:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="group relative bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden hover:border-emerald-500/50 transition-all duration-500 flex flex-col h-full shadow-lg dark:shadow-none"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="relative h-44 sm:h-48 md:h-52 overflow-hidden">
                  {/* Desktop Image */}
                  {project.image?.url && (
                    <img
                      src={project.image.url}
                      alt={project.title}
                      className="hidden md:block w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  {/* Mobile Image */}
                  {project.mobileImage?.url && (
                    <img
                      src={project.mobileImage.url}
                      alt={project.title}
                      className="block md:hidden w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-80" />
                </div>

                <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors mb-3 sm:mb-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-grow text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-auto">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white font-medium text-sm hover:bg-gray-200 dark:hover:bg-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-all group/btn"
                      >
                        <Github className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400 group-hover/btn:text-black dark:group-hover/btn:text-white transition-colors" />
                        <span>Github</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-medium text-sm hover:from-blue-500 hover:to-emerald-500 shadow-lg shadow-blue-500/20 transition-all group/btn"
                      >
                        <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-500 to-emerald-500 rounded-3xl opacity-0 group-hover:opacity-10 blur-md transition-opacity pointer-events-none" />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-12 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
            <p className="text-xl">No projects found.</p>
            <p className="mt-2 text-sm">
              The backend might be disconnected or you haven't added any work
              yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
