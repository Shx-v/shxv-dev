import React from "react";
import { Box, keyframes } from "@mui/material";

/* Keyframes converted from SCSS */
const split = keyframes`
  0% {
    transform-origin: 50% 100%;
    transform: rotate3d(0.5, 1, 0, 180deg);
    opacity: 1;
  }

  25% {
    transform-origin: 50% 100%;
    transform: rotate3d(0, 1, 0, 360deg);
  }

  50% {
    transform-origin: 100% 0%;
    transform: rotate3d(0, 1, 0, 360deg);
    opacity: 1;
  }

  75% {
    transform: rotate3d(0.5, 1, 0, 180deg);
    opacity: 0;
  }

  100% {
    transform: rotate3d(0.5, 1, 0, 180deg);
    opacity: 1;
  }
`;

const colors = [
  "#070032",
  "#0c0056",
  "#110080",
  "#1700aa",
  "#1b00c9",
  "#1f00eb",
];

const SplitSpinner = () => {
  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(#121214, #343437)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          left: "45%",
          top: "40%",
          width: 0,
          height: 0,
          transformStyle: "preserve-3d",
          perspective: 600,
          transform: "translate(-50%, -50%)",
        }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              transformOrigin: "50% 100%",
              transform: `rotate(${i * 60 + 30}deg)`,
              "&::after": {
                content: '""',
                display: "block",
                borderStyle: "solid",
                borderWidth: "100px 58px 0",
                borderColor: `transparent transparent transparent`,
                borderTopColor: colors[i],
                backfaceVisibility: "hidden",
                transform: "rotate3d(0.5, 1, 0, 180deg)",
                animation: `${split} 2s ease infinite`,
                animationDelay: `${(i * 2) / 18}s`,
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default SplitSpinner;
