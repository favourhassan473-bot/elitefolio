import React, { useState } from "react";
import useIsMobile from "../hooks/useIsMobile";
import { motion } from "framer-motion";
import { testimonials } from "../data/testimonials";

function TestimonialCard({ t, index }) {
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      style={{
        ...styles.card,
        transform: hover ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hover ? "0 12px 30px rgba(0,170,255,0.25)" : "none",
        borderColor: hover ? "rgba(0,170,255,0.5)" : "rgba(0,170,255,0.15)",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <img
        src={t.photo}
        alt={t.name}
        style={{
          ...styles.avatar,
          transform: hover ? "scale(1.08)" : "scale(1)",
        }}
      />
      <p style={styles.name}>{t.name}</p>
      <p style={styles.quote}>"{t.quote}"</p>
    </motion.div>
  );
}

export default function Testimonials() {
  const isMobile = useIsMobile();
  return (
    <section style={{ ...styles.section, padding: isMobile ? "60px 20px" : "80px 40px" }}>
      <h2 style={styles.heading}>
        <span style={styles.accent}>Testimonials</span> 💬
      </h2>
      <div style={styles.grid}>
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} t={t} index={i} />
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 40px",
    textAlign: "center",
  },
  heading: {
    fontSize: "32px",
    color: "#fff",
    marginBottom: "40px",
  },
  accent: {
    color: "#00aaff",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "#0d1420",
    padding: "28px 20px",
    borderRadius: "12px",
    color: "#fff",
    border: "1px solid rgba(0,170,255,0.15)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    border: "2px solid #00aaff",
    marginBottom: "16px",
    transition: "transform 0.3s ease",
  },
  name: {
    fontWeight: "bold",
    color: "#00aaff",
    marginBottom: "12px",
  },
  quote: {
    fontSize: "14px",
    color: "#cfd8e3",
    fontStyle: "italic",
    lineHeight: 1.6,
  },
};

