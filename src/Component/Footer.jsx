import React from "react";
import { Box, Typography, Link, Stack } from "@mui/material";
import { RxDiscordLogo, RxGithubLogo, RxInstagramLogo } from "react-icons/rx";
import { SiGeeksforgeeks } from "react-icons/si";
import { TbBrandLeetcode } from "react-icons/tb";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        color: "grey.300",
        py: 3,
        px: 2,
        backgroundColor: "transparent",
        zIndex: 2000
      }}
    >
      <Stack spacing={4} alignItems="center">
        {/* Sections */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            width: "100%",
            maxWidth: 1200,
          }}
        >
          <Box sx={{ minWidth: 200, textAlign: "center" }}>
            <Typography fontWeight="bold" mb={2}>
              Platforms
            </Typography>

            <FooterLink
              href="https://github.com/Shx-v"
              icon={<RxGithubLogo />}
              label="Github"
            />
            <FooterLink
              href="https://auth.geeksforgeeks.org/user/shxv_69/"
              icon={<SiGeeksforgeeks />}
              label="GeekForGeeks"
            />
            <FooterLink
              href="https://leetcode.com/shivranjanbharadwaj/"
              icon={<TbBrandLeetcode />}
              label="LeetCode"
            />
          </Box>
          <Box sx={{ minWidth: 200, textAlign: "center" }}>
            <Typography fontWeight="bold" mb={2}>
              Social Media
            </Typography>

            <FooterLink
              href="https://www.instagram.com/_shx_v_/"
              icon={<RxInstagramLogo />}
              label="Instagram"
            />
            <FooterLink
              href="https://twitter.com/Shiv_bharadwaj_"
              icon={<RxGithubLogo />}
              label="Twitter"
            />
            <FooterLink
              href="https://www.linkedin.com/in/shivranjan-bharadwaj-b87b70245/"
              icon={<RxDiscordLogo />}
              label="LinkedIn"
            />
          </Box>
          <Box sx={{ minWidth: 200, textAlign: "center" }}>
            <Typography fontWeight="bold" mb={2}>
              About
            </Typography>
            <Typography variant="body2">
              Web Developer driven <br />
              by innovation and excellence, <br />
              passionate about learning.
            </Typography>
          </Box>
        </Box>

        {/* Copyright */}
        <Typography variant="body2" textAlign="center">
          © Shivranjan Bharadwaj. All rights reserved.
        </Typography>
      </Stack>
    </Box>
  );
};

/* Reusable link component */
const FooterLink = ({ href, icon, label }) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    underline="none"
    color="inherit"
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 1,
      mb: 1.5,
      "&:hover": { color: "primary.main" },
    }}
  >
    {icon}
    <Typography variant="body2">{label}</Typography>
  </Link>
);

export default Footer;
