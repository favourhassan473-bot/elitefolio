import React from "react";
import { motion } from "framer-motion";
import useIsMobile from "../hooks/useIsMobile";

const stats = [
  { number: "5+", label: "Projects Shipped" },
  { number: "6", label: "Client Testimonials" },
  { number: "100%", label: "On-Time Delivery" },
];

export default function About() {
  const isMobile = useIsMobile();

  return (
    <section id="about" style={{ ...styles.section, padding: isMobile ? "60px 20px" : "100px 40px" }}>
      <motion.h2
        style={{ ...styles.heading, fontSize: isMobile ? "28px" : "36px" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        About <span style={styles.accent}>Me</span> 👨‍💻
      </motion.h2>

      <div style={{ ...styles.container, flexDirection: isMobile ? "column" : "row" }}>
        <motion.div
          style={{ ...styles.photoWrap, width: isMobile ? "160px" : "260px", height: isMobile ? "160px" : "260px" }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div style={styles.photoGlow} />
          <img src="/images/hassan.jpg" alt="Hassan" style={styles.photo} />
        </motion.div>

        <div style={styles.textCol}>
          <motion.p
            style={{ ...styles.text, fontSize: isMobile ? "15px" : "16px" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            I'm Hassan, a full-stack developer based in Lagos, Nigeria. I build complete
            SaaS products end-to-end â€” from database design to a polished, animated UI â€”
            under my own "Elite" brand of projects. My stack is Next.js, MongoDB, and
            Framer Motion, and I care about shipping things that feel fast, look sharp,
            and actually solve a real problem for the people using them.
          </motion.p>
          <motion.p
            style={{ ...styles.text, fontSize: isMobile ? "15px" : "16px" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Whether it's a booking platform for local businesses, a real estate
            listings site, or a full e-commerce store, I handle the whole build
            myself â€” design, backend, deployment, and everything in between.
          </motion.p>

          <div style={{ ...styles.statsRow, flexDirection: isMobile ? "column" : "row" }}>
            {stats.map((s, i) => (
              <motion.div
                key={i}
                style={styles.statCard}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              >
                <span style={styles.statNumber}>{s.number}</span>
                <span style={styles.statLabel}>{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    scrollMarginTop: "80px",
    maxWidth: "1100px",
    margin: "0 auto",
  },
  heading: {
    fontWeight: "bold",
    color: "#fff",
    marginBottom: "40px",
    textAlign: "center",
  },
  accent: {
    color: "#00aaff",
  },
  container: {
    display: "flex",
    gap: "48px",
    alignItems: "center",
  },
  photoWrap: {
    position: "relative",
    flexShrink: 0,
    margin: "0 auto",
  },
  photoGlow: {
    position: "absolute",
    inset: "-10px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(0,170,255,0.35) 0%, rgba(0,170,255,0) 70%)",
    filter: "blur(10px)",
    zIndex: 0,
  },
  photo: {
    position: "relative",
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    border: "3px solid #00aaff",
    objectFit: "cover",
    zIndex: 1,
  },
  textCol: {
    flex: 1,
  },
  text: {
    color: "#9fb0c3",
    lineHeight: 1.7,
    marginBottom: "16px",
  },
  statsRow: {
    display: "flex",
    gap: "16px",
    marginTop: "24px",
  },
  statCard: {
    background: "#0d1420",
    border: "1px solid rgba(0,170,255,0.15)",
    borderRadius: "10px",
    padding: "16px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#00aaff",
  },
  statLabel: {
    fontSize: "12px",
    color: "#6b7d91",
    marginTop: "4px",
    textAlign: "center",
  },
};
