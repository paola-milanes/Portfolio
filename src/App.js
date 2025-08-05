import React from "react";
import HeroSection from "./components/portfolio/HeroSection";
import AboutSection from "./components/portfolio/AboutSection";
import ProjectsSection from "./components/portfolio/ProjectsSection";
import ContactSection from "./components/portfolio/ContactSection";
import "./App.css"; // Import custom styles

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4" href="#home">
            Portfolio
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">
                  Projects
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="bg-dark text-white py-5">
        <div className="container text-center">
          <h3 className="fs-2 fw-bold mb-3">
            Let's Build Something <span className="gradient-text">Amazing</span>
          </h3>
          <p className="text-white-50 mx-auto" style={{ maxWidth: "600px" }}>
            Full Stack Developer specializing in React, Node.js, and modern web
            technologies.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
