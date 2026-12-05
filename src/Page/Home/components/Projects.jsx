import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ProjectCard from "./ProjectCard";
import { Projects_Data } from "../../../Constant";
import { Grid } from "@mui/material";

const Projects = () => {
  return (
    <Box
      component="section"
      id="projects"
      sx={{
        py: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography
        sx={{
          fontSize: 40,
          fontWeight: 600,
          py: 10,
          background: "linear-gradient(to right, #a855f7, #22d3ee)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textAlign: "center",
        }}
      >
        My Projects
      </Typography>

      <Grid container spacing={5} marginX={5}>
        {Projects_Data.map((project, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
            <ProjectCard
              src={project.src}
              title={project.title}
              description={project.description}
              tags={project.tags}
              github={project.github}
              githubBackend={project.githubBackend}
              pageLink={project.pageLink}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Projects;
