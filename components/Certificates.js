import React from "react";
import { motion } from "framer-motion";
import { certificates } from "../data/certificates";
import useIsMobile from "../hooks/useIsMobile";

export default function Certificates() {
  const isMobile = useIsMobile();

  return (
    <section id="certificates" style={{ ...styles.section, padding: isMobile ? "60px 20px" : "80px 40px" }}>
      <h2 style={styles.heading}>
        <span style={styles.accent}>Certificates</span> 🏆
      </h2>
      <div style={styles.grid}>
        {certificates.map((c, i) => (
          <motion.div
            key={i}
            style={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div style={styles.badge}>🎓</div>
            <p style={styles.title}>{c.title}</p>
            <p style={styles.issuer}>{c.issuer}</p>
          </motion.div>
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
    textAlign: "center",
  },
  accent: {
    color: "#00aaff",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  card: {
    background: "#0d1420",
    border: "1px solid rgba(0,170,255,0.15)",
    borderRadius: "12px",
    padding: "24px",
    textAlign: "center",
  },
  badge: {
    fontSize: "32px",
    marginBottom: "12px",
  },
  title: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: "15px",
    marginBottom: "6px",
  },
  issuer: {
    color: "#6b7d91",
    fontSize: "13px",
  },
};