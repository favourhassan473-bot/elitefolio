import React from "react";
import { motion } from "framer-motion";
import useIsMobile from "../hooks/useIsMobile";

export default function Hero() {
  const isMobile = useIsMobile();

  return (
    <section style={styles.section}>
      <div style={styles.glow} />
      <motion.p
        style={styles.eyebrow}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Full-Stack Developer
      </motion.p>
      <motion.h1
        style={{ ...styles.title, fontSize: isMobile ? "36px" : "56px" }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        I'm <span style={styles.titleAccent}>Hassan</span>
      </motion.h1>
      <motion.p
        style={{ ...styles.subtitle, fontSize: isMobile ? "15px" : "18px" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25 }}
      >
        I build fast, polished SaaS products end-to-end — from database to deploy.
      </motion.p>
      <motion.a
        href="#projects"
        style={styles.button}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        whileHover={{ scale: 1.05 }}
      >
        See My Work
      </motion.a>
    </section>
  );
}

const styles = {
  section: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
    padding: "0 20px",
  },
  glow: {
    position: "absolute",
    top: "20%",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(0,170,255,0.25) 0%, rgba(0,170,255,0) 70%)",
    filter: "blur(20px)",
    zIndex: 0,
  },
  eyebrow: {
    color: "#00aaff",
    fontSize: "14px",
    fontWeight: 600,
    letterSpacing: "2px",
    textTransform: "uppercase",
    marginBottom: "16px",
    zIndex: 1,
  },
  title: {
    fontWeight: "bold",
    color: "#fff",
    margin: 0,
    zIndex: 1,
  },
  titleAccent: {
    background: "linear-gradient(90deg, #00aaff, #66d9ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    color: "#9fb0c3",
    marginTop: "18px",
    maxWidth: "560px",
    zIndex: 1,
  },
  button: {
    marginTop: "36px",
    padding: "14px 32px",
    background: "linear-gradient(90deg, #00aaff, #0066ff)",
    color: "#fff",
    borderRadius: "30px",
    fontWeight: "bold",
    textDecoration: "none",
    boxShadow: "0 0 25px rgba(0,170,255,0.4)",
    zIndex: 1,
  },
};