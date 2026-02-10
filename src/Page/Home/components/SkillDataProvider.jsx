import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Box from "@mui/material/Box";

const MotionBox = motion.create(Box);

const SkillDataProvider = ({ src, width, height, index }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const animationDelay = 0.3;

  return (
    <MotionBox
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: inView ? 1 : 0 }}
      transition={{ delay: index * animationDelay }}
    >
      <Box component={"img"} src={src} width={width} height={height} alt="skill" />
    </MotionBox>
  );
};

export default SkillDataProvider;
