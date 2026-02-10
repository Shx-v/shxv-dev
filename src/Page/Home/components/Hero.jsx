import React from "react";
import Box from "@mui/material/Box";
import HeroContent from "./HeroConent";

const Hero = () => {
  return (
    <Box
      id="about-me"
      sx={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Background Video */}
      <Box
        component="video"
        autoPlay
        muted
        loop
        playsInline
        sx={{
          position: "absolute",
          top: "-300px",
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: "rotate(180deg)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <source src="/blackhole.webm" type="video/webm" />
      </Box>

      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <HeroContent />
      </Box>
    </Box>
  );
};

export default Hero;
