import React from "react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>&copy; {new Date().getFullYear()} Hassan. All rights reserved.</p>
      <div style={styles.links}>
        <a href="https://github.com/favourhassan473-bot" target="_blank" rel="noreferrer" style={styles.link}>GitHub</a>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    padding: "40px",
    textAlign: "center",
    borderTop: "1px solid rgba(0,170,255,0.15)",
  },
  text: {
    color: "#6b7d91",
    fontSize: "14px",
  },
  links: {
    marginTop: "10px",
  },
  link: {
    color: "#00aaff",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: 600,
  },
};