import React, { useEffect, useRef, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

const Header = () => {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Always show header near top
      if (currentY <= 10) {
        setVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      // Scroll up → show
      if (currentY < lastScrollY.current) {
        setVisible(true);
      }
      // Scroll down → hide
      else if (currentY > lastScrollY.current) {
        setVisible(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={6}
      sx={{
        height: 65,
        backdropFilter: "blur(10px)",
        backgroundColor: "transparent",
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.3s ease",
        zIndex: (theme) => theme.zIndex.appBar,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box display="flex" alignItems="center" gap={1}>
          <Box component={"img"} src="/NavLogo.png" width={60} />
          <Typography fontWeight="bold">Shxv.Dev</Typography>
        </Box>

        <Box display="flex" gap={2}>
          <Button
            color="inherit"
            disableRipple
            href="#about-me"
            sx={{
              textTransform: "none",
              "&:hover": {
                backgroundColor: "transparent",
              },
            }}
          >
            About
          </Button>
          <Button
            color="inherit"
            disableRipple
            href="#projects"
            sx={{
              textTransform: "none",
              "&:hover": {
                backgroundColor: "transparent",
              },
            }}
          >
            Projects
          </Button>
          <Button
            color="inherit"
            disableRipple
            href="#skills"
            sx={{
              textTransform: "none",
              "&:hover": {
                backgroundColor: "transparent",
              },
            }}
          >
            Skills
          </Button>
          <Button
            color="inherit"
            disableRipple
            href="#connect"
            sx={{
              textTransform: "none",
              "&:hover": {
                backgroundColor: "transparent",
              },
            }}
          >
            Connect
          </Button>
          <Button
            variant="outlined"
            sx={{ borderRadius: "20px", textTransform: "none" }}
            onClick={() => {
              const link = document.createElement("a");
              link.href = "/Shivranjan Bharadwaj_Resume.pdf";
              link.download = "Shivranjan Bharadwaj Resume.pdf";
              link.click();
            }}
          >
            Resume
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
