import React from "react";

export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      {/* Decorative Background Balls */}
      <div className="decorative-ball ball-1"></div>
      <div className="decorative-ball ball-2"></div>

      <div className="container">
        {/* Hero Title Section */}
        <h1 className="hero-title text-center mb-4">
          <span className="text-dark">Hello, I'm</span>
          <br />
          <span className="gradient-text">Paola Milanes</span>
        </h1>
        <p className="hero-description text-center mb-5">
          Full Stack Developer crafting exceptional digital experiences with
          modern technologies.
        </p>

        {/* Technologies I Use (No box around it now) */}
        <h5 className="text-center mb-4">Technologies I Use</h5>
        <div className="tech-stack d-flex justify-content-center flex-wrap gap-3">
          {[
            "React",
            "JavaScript",
            "HTML",
            "SQL",
            "Node.js",
            "Express.js",
            "Git",
          ].map((tech) => (
            <span key={tech} className="badge badge-tech">
              {tech}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="cta-buttons text-center mb-5">
          <a href="#projects" className="btn btn-primary mx-2">
            View My Work
          </a>
          <a href="#contact" className="btn btn-outline-secondary mx-2">
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="social-links text-center">
          <a
            href="https://github.com/paola-milanes"
            className="social-link mx-2"
            target="_blank"
          >
            <i className="bi bi-github" style={{ fontSize: "2rem" }}></i>
          </a>
          <a
            href="https://www.linkedin.com/in/paola-milanes/"
            target="_blank"
            className="social-link mx-2"
          >
            <i className="bi bi-linkedin" style={{ fontSize: "2rem" }}></i>
          </a>
          <a href="mailto:paola.milanes@gmail.com" className="social-link mx-2">
            <i className="bi bi-envelope" style={{ fontSize: "2rem" }}></i>
          </a>
        </div>
      </div>
    </section>
  );
}
