import React from "react";
import useIsMobile from "../hooks/useIsMobile";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  const isMobile = useIsMobile();
  return (
    <section id="projects" style={{ ...styles.section, padding: isMobile ? "60px 20px" : "80px 40px" }}>
      <h2 style={styles.heading}>My Work 💻</h2>
      <div style={styles.grid}>
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 40px",
    scrollMarginTop: "80px",
  },
  heading: {
    fontSize: "32px",
    color: "#fff",
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
  },
};

