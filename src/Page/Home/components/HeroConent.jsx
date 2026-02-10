import React from "react";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { HiSparkles } from "react-icons/hi2";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "../../../Util/motion";

const MotionBox = motion.create(Box);
const MotionTypography = motion.create(Typography);
const MotionButton = motion.create(Button);

const HeroContent = () => {
  return (
    <MotionBox
      initial="hidden"
      animate="visible"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 4, md: 10 },
        mt: { xs: 12, md: 20 },
        width: "100%",
        zIndex: 20,
      }}
    >
      <Stack
        spacing={3}
        sx={{
          width: "100%",
          maxWidth: 600,
        }}
      >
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
            width: "fit-content",
          }}
        >
          <HiSparkles style={{ width: 20, height: 20, color: "#b49bff" }} />
          <Typography fontSize={13} color="white">
            Software Development Engineer
          </Typography>
        </MotionBox>

        <MotionTypography
          variants={slideInFromLeft(0.5)}
          sx={{
            fontWeight: "bold",
            color: "white",
            lineHeight: 1.1,
            fontSize: { xs: "10vw", sm: "4vw" },
          }}
        >
          Crafting{" "}
          <Box
            component="span"
            sx={{
              background: "linear-gradient(to right, #a855f7, #22d3ee)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            digital experiences
          </Box>{" "}
          with lines of code
        </MotionTypography>

        <MotionTypography
          variants={slideInFromLeft(0.8)}
          sx={{
            color: "grey.400",
            fontSize: { xs: 12, md: 18 },
            maxWidth: "80vw"
          }}
        >
          I&apos;m{" "}
          <Box
            component="span"
            sx={{
              background: "linear-gradient(to right, #a855f7, #22d3ee)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 600,
            }}
          >
            Shivranjan Bharadwaj
          </Box>
          , a Software Development Engineer with experience in web and software
          development. Check out my projects and skills.
        </MotionTypography>

        <MotionButton
          variants={slideInFromLeft(1)}
          href="https://shxv-dev-3.vercel.app/"
          sx={{
            width: 200,
            borderRadius: 2,
            border: "1px solid rgba(112, 66, 248, 0.55)",
            color: "white",
            textTransform: "none",
          }}
        >
          View More!
        </MotionButton>
      </Stack>

      <MotionBox
        variants={slideInFromRight(0.8)}
        sx={{
          display: { xs: "none", md: "flex" },
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Box
          component={"img"}
          src="/mainIconsdark.svg"
          alt="work icons"
          width={650}
          height={650}
        />
      </MotionBox>
    </MotionBox>
  );
};

export default HeroContent;
