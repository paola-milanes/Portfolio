import React from "react";
import { Code, Database, Globe, Smartphone } from "lucide-react"; // Import icons

export default function AboutSection() {
  const skills = [
    {
      icon: Globe,
      title: "Frontend Development",
      description:
        "Creating responsive user interfaces with React, HTML5, and CSS3.",
    },
    {
      icon: Database,
      title: "Backend Development",
      description:
        "Building robust server-side applications and APIs with Node.js and SQL.",
    },
    {
      icon: Code,
      title: "Full Stack Integration",
      description:
        "Seamlessly connecting frontend and backend systems for complete solutions.",
    },
    {
      icon: Smartphone,
      title: "Modern Development",
      description:
        "Using cutting-edge tools and best practices for scalable applications.",
    },
  ];

  return (
    <section id="about" style={{ padding: "5rem 0", backgroundColor: "#fff" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
          About <span style={{ color: "#bebeef" }}>Me</span>
        </h2>
        <p style={{ fontSize: "1.25rem", color: "" }}>
          I am based in California and i'm a web developer with a passion for
          front end development. I am a dedicated professional with a background
          in data analytics, transitioning towards a career in Cyber Security. I
          approach challenges with a strategic mindset, always seeking
          opportunities for continuous improvement and growth. I am eager to
          contribute my skills and knowledge to the Cyber Security field and am
          committed to delivering high-quality solutions that drive innovation,
          impact, and security.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "2rem",
          justifyContent: "center",
        }}
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            style={{
              width: "300px",
              backgroundColor: "#f8f9fa",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
              overflow: "hidden",
              transition: "transform 0.3s ease-in-out",
            }}
            className="hover-scale"
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#F7B6BE",
                color: "#fff",
                padding: "1rem",
                fontSize: "2rem",
              }}
            >
              <skill.icon size={24} />
            </div>

            <div style={{ padding: "1rem" }}>
              <h3 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                {skill.title}
              </h3>
              <p style={{ color: "#6c757d" }}>{skill.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
