import React, { useState } from "react";

export default function ProjectCard({ project }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      style={{
        ...styles.card,
        transform: hover ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hover ? "0 12px 30px rgba(0,170,255,0.25)" : "none",
        borderColor: hover ? "rgba(0,170,255,0.5)" : "rgba(0,170,255,0.15)",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={styles.imageWrap}>
        <img
          src={project.image}
          alt={project.name}
          style={{
            ...styles.image,
            transform: hover ? "scale(1.08)" : "scale(1)",
          }}
        />
      </div>
      <h3 style={styles.title}>{project.name}</h3>
      <p style={styles.desc}>{project.description}</p>
      <div style={styles.links}>
        <a href={project.liveUrl} target="_blank" rel="noreferrer" style={styles.link}>Live ↗</a>
        <a href={project.githubUrl} target="_blank" rel="noreferrer" style={styles.link}>GitHub ↗</a>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#0d1420",
    borderRadius: "16px",
    overflow: "hidden",
    color: "#fff",
    border: "1px solid rgba(0,170,255,0.15)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
  },
  imageWrap: {
    width: "100%",
    height: "180px",
    background: "#0a0f18",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.4s ease",
  },
  title: {
    fontSize: "20px",
    margin: "16px 16px 8px 16px",
  },
  desc: {
    fontSize: "14px",
    color: "#9fb0c3",
    margin: "0 16px 16px 16px",
  },
  links: {
    display: "flex",
    gap: "16px",
    margin: "0 16px 16px 16px",
  },
  link: {
    color: "#00aaff",
    fontSize: "14px",
    fontWeight: 600,
    textDecoration: "none",
  },
};