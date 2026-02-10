import React from "react";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { slideInFromLeft, slideInFromTop } from "../../../Util/motion";
import { HiSparkles } from "react-icons/hi2";

const MotionBox = motion.create(Box);
const MotionTypography = motion.create(Typography);

const SkillText = () => {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Badge */}
      <MotionBox
        variants={slideInFromTop}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          px: 1.5,
          py: 1,
          borderRadius: "999px",
          border: "1px solid rgba(112, 66, 248, 0.55)",
          opacity: 0.9,
        }}
      >
        <HiSparkles style={{ width: 20, height: 20, color: "#b49bff" }} />
        <Typography fontSize={13} color="white">
          Think better with AI
        </Typography>
      </MotionBox>

      {/* Heading */}
      <MotionTypography
        variants={slideInFromLeft(0.5)}
        sx={{
          mt: 1,
          mb: 2,
          fontSize: 30,
          fontWeight: 500,
          textAlign: "center",
          color: "white",
        }}
      >
        Making apps with modern technologies
      </MotionTypography>
    </Box>
  );
};

export default SkillText;
