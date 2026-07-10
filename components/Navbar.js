import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useIsMobile from "../hooks/useIsMobile";

var links = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Certificates", id: "certificates" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

function scrollToSection(id) {
  var el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Navbar() {
  var isMobile = useIsMobile();
  var openState = useState(false);
  var open = openState[0];
  var setOpen = openState[1];

  function handleClick(e, id) {
    e.preventDefault();
    setOpen(false);
    setTimeout(function () {
      scrollToSection(id);
    }, 100);
  }

  if (isMobile) {
    return (
      <nav style={styles.navMobile}>
        <button
          style={styles.hamburger}
          onClick={function () {
            setOpen(!open);
          }}
          aria-label="Menu"
        >
          <span
            style={{
              ...styles.bar,
              transform: open ? "rotate(45deg) translate(5px, 5px)" : "none",
            }}
          />
          <span style={{ ...styles.bar, opacity: open ? 0 : 1 }} />
          <span
            style={{
              ...styles.bar,
              transform: open ? "rotate(-45deg) translate(5px, -5px)" : "none",
            }}
          />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              style={styles.dropdown}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
            >
              {links.map(function (link) {
                return (
                  <a
                    key={link.id}
                    href={"#" + link.id}
                    style={styles.dropdownLink}
                    onClick={function (e) {
                      handleClick(e, link.id);
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    );
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.links}>
        {links.map(function (link) {
          return (
            <a
              key={link.id}
              href={"#" + link.id}
              style={styles.link}
              onClick={function (e) {
                handleClick(e, link.id);
              }}
            >
              {link.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

var styles = {
  nav: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 100,
    padding: "20px 40px",
    background: "rgba(6, 9, 17, 0.7)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(0, 170, 255, 0.15)",
  },
  links: {
    display: "flex",
    gap: "36px",
  },
  link: {
    color: "#cfd8e3",
    textDecoration: "none",
    fontWeight: 500,
    fontSize: "15px",
  },
  navMobile: {
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 100,
    background: "rgba(6, 9, 17, 0.85)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(0, 170, 255, 0.15)",
  },
  hamburger: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "5px",
    width: "44px",
    height: "44px",
    margin: "0 auto",
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  bar: {
    width: "22px",
    height: "2px",
    background: "#00aaff",
    transition: "all 0.25s ease",
  },
  dropdown: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    overflow: "hidden",
    paddingBottom: "12px",
  },
  dropdownLink: {
    color: "#cfd8e3",
    textDecoration: "none",
    fontWeight: 500,
    fontSize: "16px",
    padding: "12px 0",
  },
};
