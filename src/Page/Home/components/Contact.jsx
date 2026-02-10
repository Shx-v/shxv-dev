import React, { useRef } from "react";
// import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import emailjs from "@emailjs/browser";
import { FaCalendarDay } from "react-icons/fa";

import { slideInFromTop } from "../../../Util/motion";
import { Grid, Link } from "@mui/material";

const MotionBox = motion.create(Box);

const Encryption = () => {
  const subject = encodeURIComponent("General Discussion Opportunity");
  const body = encodeURIComponent(
    "Hi Shivranjan,\n\n" +
      "I came across your profile and would like to connect for a general discussion regarding your experience and potential opportunities.\n\n" +
      "Please let me know a convenient time to connect.\n\n" +
      "Best regards,",
  );

  const mailToLink = `mailto:shivranjanbharadwaj@gmail.com?subject=${subject}&body=${body}`;

  const form = useRef(null);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_34xgx3v", "template_3kkfucq", form.current, {
        publicKey: "NOvswO86buoLe_GPt",
      })
      .then(() => {
        form.current.reset();
      })
      .catch((error) => {
        console.error("FAILED...", error.text);
      });
  };

  return (
    <Box
      component="section"
      id="connect"
      sx={{
        position: "relative",
        minHeight: "100vh",
        mb: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <MotionBox variants={slideInFromTop} initial="hidden" animate="visible">
        <Typography
          sx={{
            fontSize: 40,
            fontWeight: 600,
            py: 10,
            background: "linear-gradient(to right, #a855f7, #22d3ee)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",
            zIndex: 20,
            position: "relative",
          }}
        >
          Connect with me
        </Typography>
      </MotionBox>

      <Grid
        container
        spacing={{ xs: 6, md: 12 }}
        px={{ xs: 3, md: 10, lg: 20 }}
        maxWidth="lg"
        zIndex={20}
        alignItems="center"
        justifyContent="center"
      >
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            component="section"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <MotionBox sx={{ zIndex: 10 }}>
              <Stack
                spacing={4}
                alignItems="center"
                textAlign="center"
                maxWidth={600}
                px={3}
              >
                <Typography
                  sx={{
                    fontSize: 42,
                    fontWeight: 700,
                    background: "linear-gradient(to right, #a855f7, #22d3ee)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Let’s Talk
                </Typography>

                <Typography color="grey.300" fontSize={18}>
                  Prefer a quick call instead of emails? Pick a time that works
                  for you using my Google Calendar.
                </Typography>

                <Button
                  startIcon={<FaCalendarDay />}
                  size="large"
                  href="https://calendar.app.google/kdofnG1Md2gESCoZ7"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: 16,
                    fontWeight: 600,
                    textTransform: "none",
                    borderRadius: 2,
                    background: "linear-gradient(to right, #a855f7, #22d3ee)",
                    color: "white",
                    "&:hover": { opacity: 0.9 },
                  }}
                >
                  Schedule via Google Calendar
                </Button>

                <Typography variant="caption" color="grey.500">
                  No forms • No emails • Auto Google Meet link
                </Typography>
              </Stack>
            </MotionBox>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ color: "white" }}>
            <Typography gutterBottom>
              If you have any questions, inquiries, or would like to discuss a
              project, feel free to reach out through the following channels:
            </Typography>

            <Typography mt={2}>
              Email:{" "}
              <Link href={mailToLink} underline="hover" color="inherit">
                shivranjanbharadwaj@gmail.com
              </Link>
            </Typography>
            <Typography>Phone: +91 9827626647</Typography>
            <Typography>
              Availability: Currently accepting new projects.
            </Typography>

            <Typography mt={2}>
              Looking forward to connecting with you!
            </Typography>
          </Box>
        </Grid>
      </Grid>

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.4,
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
          src="/encryption.webm"
          sx={{
            width: "100%",
            height: "auto",
          }}
        />
      </Box>
    </Box>
  );
};

export default Encryption;
