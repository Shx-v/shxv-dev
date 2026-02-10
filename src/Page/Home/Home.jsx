import React from "react";
import { Box } from "@mui/material";
import Hero from "./components/Hero";
import Skills from "./components/Skill";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "../../Component/Footer";

const Home = () => {
  return (
    <Box sx={{ height: "100%", width: "100%" }}>
      <Hero />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </Box>
  );
};

export default Home;
