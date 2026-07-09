import React, { useState } from "react";
import useIsMobile from "../hooks/useIsMobile";
import { skills } from "../data/skills";

function SkillCard({ skill }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      style={{
        ...styles.card,
        transform: hover ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hover ? "0 10px 25px rgba(0,170,255,0.25)" : "none",
        borderColor: hover ? "rgba(0,170,255,0.6)" : "rgba(0,170,255,0.15)",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {skill.icon && (
        <img
          src={"https://cdn.simpleicons.org/" + skill.icon + "/00aaff"}
          alt={skill.name}
          style={{
            ...styles.icon,
            transform: hover ? "scale(1.15)" : "scale(1)",
          }}
        />
      )}
      <span>{skill.name}</span>
    </div>
  );
}

export default function Skills() {
  const isMobile = useIsMobile();

  return (
    <section id="skills" style={{ ...styles.section, padding: isMobile ? "60px 20px" : "80px 40px" }}>
      <h2 style={styles.heading}>My Skills 🛠️</h2>
      <div style={styles.grid}>
        {skills.map((skill, i) => (
          <SkillCard key={i} skill={skill} />
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    scrollMarginTop: "80px",
  },
  heading: {
    fontSize: "32px",
    color: "#fff",
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "16px",
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#0d1420",
    padding: "20px",
    borderRadius: "10px",
    color: "#fff",
    border: "1px solid rgba(0,170,255,0.15)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
    cursor: "default",
  },
  icon: {
    width: "24px",
    height: "24px",
    flexShrink: 0,
    transition: "transform 0.3s ease",
  },
};