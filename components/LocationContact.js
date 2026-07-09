import React, { useState } from "react";
import useIsMobile from "../hooks/useIsMobile";
import { motion } from "framer-motion";

export default function LocationContact() {
  const isMobile = useIsMobile();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("Message sent!");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("Something went wrong.");
      }
    } catch (err) {
      setStatus("Something went wrong.");
    }
  };

  return (
    <section id="contact" style={styles.section}>
      <h2 style={styles.heading}>
        Location & <span style={styles.accent}>Contact</span> 📍
      </h2>
      <div style={{ ...styles.container, gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr" }}>
        <motion.div
          style={styles.mapWrap}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <iframe
            title="location"
            style={styles.map}
            src="https://www.google.com/maps?q=Lagos,Nigeria&output=embed"
            loading="lazy"
          />
        </motion.div>
        <motion.form
          onSubmit={handleSubmit}
          style={styles.form}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <input
            style={styles.input}
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            style={styles.textarea}
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            required
          />
          <motion.button
            type="submit"
            style={styles.button}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Send Message
          </motion.button>
          {status && <p style={styles.status}>{status}</p>}
        </motion.form>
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
  accent: {
    color: "#00aaff",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
  },
  mapWrap: {
    borderRadius: "12px",
    overflow: "hidden",
    border: "1px solid rgba(0,170,255,0.15)",
  },
  map: {
    width: "100%",
    height: "350px",
    border: 0,
    display: "block",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  input: {
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid rgba(0,170,255,0.2)",
    background: "#0d1420",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
  },
  textarea: {
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid rgba(0,170,255,0.2)",
    background: "#0d1420",
    color: "#fff",
    minHeight: "120px",
    fontSize: "14px",
    outline: "none",
    fontFamily: "inherit",
  },
  button: {
    padding: "14px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(90deg, #00aaff, #0066ff)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 0 20px rgba(0,170,255,0.3)",
  },
  status: {
    color: "#9fb0c3",
    fontSize: "14px",
  },
};

