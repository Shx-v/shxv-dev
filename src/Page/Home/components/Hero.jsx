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
        // height: "100vh",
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
          top: { xs: "-145px", sm: "-105px", md: "-335px", lg: "-335px" },
          left: 0,
          width: {
            xs: "100%",
            sm: "100%",
            md: "100%",
            lg: "100%",
            xl: "100%",
          },
          height: "100%",
          objectFit: "cover",
          transform: "rotate(180deg)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <Box component={"source"} src="/blackhole.webm" type="video/webm" />
      </Box>

      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          width: "100%",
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
