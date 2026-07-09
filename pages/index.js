import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Certificates from "../components/Certificates";
import Projects from "../components/Projects";
import LocationContact from "../components/LocationContact";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div style={styles.page}>
      <Navbar />
      <Hero />
      <div className="gradient-band">
        <About />
      </div>
      <Skills />
      <div className="gradient-band">
        <Certificates />
      </div>
      <Projects />
      <div className="gradient-band">
        <Testimonials />
      </div>
      <LocationContact />
      <Footer />
    </div>
  );
}

const styles = {
  page: {
    background: "#0d0d0d",
    minHeight: "100vh",
  },
};