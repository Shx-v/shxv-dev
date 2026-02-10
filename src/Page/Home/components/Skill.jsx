import React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import SkillText from "./SkillText";
import SkillDataProvider from "./SkillDataProvider";
import {
  Backend_skills,
  Frontend_skills,
  Other_skills,
  Programming_skills,
} from "../../../Constant";

const Skills = () => {
  return (
    <Box
      component="section"
      id="skills"
      sx={{
        position: "relative",
        overflow: "hidden",
        py: 20,
        pb: 20,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3,
        transform: "scale(0.9)",
      }}
    >
      <SkillText />

      {/* Frontend Skills */}
      <Stack
        direction="row"
        flexWrap="wrap"
        justifyContent="space-around"
        alignItems="center"
        gap={5}
        mt={4}
      >
        {Frontend_skills.map((image, index) => (
          <SkillDataProvider
            key={index}
            src={image.Image}
            width={image.width}
            height={image.height}
            index={index}
          />
        ))}
      </Stack>

      <Stack
        direction="row"
        flexWrap="wrap"
        justifyContent="space-around"
        alignItems="center"
        gap={5}
        mt={4}
      >
        {Backend_skills.map((image, index) => (
          <SkillDataProvider
            key={index}
            src={image.Image}
            width={image.width}
            height={image.height}
            index={index}
          />
        ))}
      </Stack>
      <Stack
        direction="row"
        flexWrap="wrap"
        justifyContent="space-around"
        alignItems="center"
        gap={5}
        mt={4}
      >
        {Programming_skills.map((image, index) => (
          <SkillDataProvider
            key={index}
            src={image.Image}
            width={image.width}
            height={image.height}
            index={index}
          />
        ))}
      </Stack>


      <Stack
        direction="row"
        flexWrap="wrap"
        justifyContent="space-around"
        alignItems="center"
        gap={5}
        mt={4}
      >
        {Other_skills.map((image, index) => (
          <SkillDataProvider
            key={index}
            src={image.Image}
            width={image.width}
            height={image.height}
            index={index}
          />
        ))}
      </Stack>

      {/* Background Video */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: -10,
          opacity: 0.3,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <Box
          component="video"
          autoPlay
          muted
          loop
          playsInline
          preload="false"
          src="/cards-video.webm"
          sx={{
            width: "100%",
            height: "auto",
          }}
        />
      </Box>
    </Box>
  );
};

export default Skills;
