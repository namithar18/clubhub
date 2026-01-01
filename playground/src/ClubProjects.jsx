import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ClubProjects.css";

const ClubProjects = ({ club }) => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (!club?.name) return;
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/projects/${club.name}`);
        setProjects(res.data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      }
    };
    fetchProjects();
  }, [club]);

  return (
    <div className="club-projects-page">
      <h1 className="club-projects-title">{club.name} Projects</h1>
      <p className="club-projects-subtitle">
        Explore innovative projects developed by {club.name}.
      </p>

      <div className="club-projects-grid">
        {projects.length > 0 ? (
          projects.map((project, index) => (
            <div key={index} className="club-card">
              <div className="club-card-content">
                <h2 className="club-card-title">{project.title}</h2>
                <p className="club-card-description">{project.description}</p>
                <div className="club-card-meta">
                  <p>
                    <strong>Tech Stack:</strong>{" "}
                    {project.techStack || "Not specified"}
                  </p>
                  <p>
                    <strong>Year:</strong> {project.year || "N/A"}
                  </p>
                  <p>
                    <strong>Status:</strong> {project.status || "Ongoing"}
                  </p>
                </div>
                <div className="club-card-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="club-card-link"
                    >
                      💻 GitHub
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="club-card-link"
                    >
                      🌐 Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-projects">No projects available for this club yet.</p>
        )}
      </div>
    </div>
  );
};

export default ClubProjects;
