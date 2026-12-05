import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";

import { FaGithub, FaLink, FaServer } from "react-icons/fa";
import { Chip, Stack, Tooltip } from "@mui/material";

const ProjectCard = ({
  src,
  title,
  description,
  github,
  githubBackend,
  pageLink,
  tags = [],
}) => {
  return (
    <Box
      sx={{
        height: "100%",
        borderRadius: 2,
        overflow: "hidden",
        border: "1px solid #2A0E61",
        boxShadow: 6,
        bgcolor: "rgba(0,0,0,0.3)",
        marginBottom: 2,
      }}
    >
      <Box sx={{ width: "100%" }}>
        <Box
          component={"img"}
          src={src}
          alt={title}
          width={1000}
          height={1000}
          style={{ width: "100%", height: "auto", objectFit: "contain" }}
        />
      </Box>

      <Box p={2}>
        <Typography variant="h6" fontWeight={600} color="white">
          {title}
        </Typography>

        <Typography variant="body2" sx={{ mt: 1, color: "grey.400" }}>
          {description}
        </Typography>

        <Stack direction="row" gap={1} flexWrap="wrap" marginTop={2}>
          {tags.map((tag, index) => (
            <Chip key={index} label={tag} variant="outlined" size="small" />
          ))}
        </Stack>
      </Box>

      <Box p={2} display="flex" gap={1}>
        {pageLink && (
          <Link href={pageLink} target="_blank">
            <IconButton color="primary">
              <FaLink />
            </IconButton>
          </Link>
        )}

        {github && (
          <Tooltip title={githubBackend ? "Frontend code" : "Source code"}>
            <Link href={github} target="_blank">
              <IconButton color="primary">
                <FaGithub />
              </IconButton>
            </Link>
          </Tooltip>
        )}

        {githubBackend && (
          <Tooltip title="Backend code">
            <Link href={githubBackend} target="_blank">
              <IconButton color="primary">
                <FaServer />
              </IconButton>
            </Link>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
};

export default ProjectCard;
