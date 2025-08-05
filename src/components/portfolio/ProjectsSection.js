import React from "react";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "../../data/projects"; // Local data

export default function ProjectsSection() {
  // Limiting to 5 projects for demonstration purposes
  const limitedProjects = projects.slice(0, 5);

  return (
    <section id="projects" className="projects-section py-5 bg-light">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-5">
          <h2 className="section-title display-4 text-dark">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="lead text-muted">A selection of my recent work.</p>
        </div>

        {/* Projects Grid */}
        <div className="row g-4 justify-content-center gap-4">
          {limitedProjects.map((project) => (
            <div key={project.id} className="col-12 col-md-12 col-lg-10">
              {/* Project Card */}
              <div className="card h-100 shadow-lg border-light rounded-3">
                {/* Card Header */}
                <div className="card-header text-center bg-gradient-to-r from-teal-400 to-blue-500 text-white py-4">
                  <h3 className="card-title">{project.title}</h3>
                </div>
                {/* Card Body */}
                <div className="card-body">
                  <p className="card-text text-muted">{project.description}</p>

                  {/* Technologies */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="badge text-white"
                          style={{ backgroundColor: "#F7B6BE", color: "white" }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
