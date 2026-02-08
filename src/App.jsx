import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import ParticlesBackground from "./Components/ParticlesBackground";
import CustomCursor from "./Components/CustomCursor";

import { ThemeProvider } from "./context/ThemeContext";

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <div className="relative gradient text-gray-900 dark:text-white bg-white dark:bg-black transition-colors duration-300">
          <CustomCursor />
          {/* <ParticlesBackground/> */}

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Navbar />
                  <Home />
                  <About />
                  <Skills />
                  <Projects />
                  <Experience />
                  <Contact />
                  <Footer />
                </>
              }
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;
