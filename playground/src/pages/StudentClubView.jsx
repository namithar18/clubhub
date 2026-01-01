// src/pages/StudentClubView.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../Clubs/TechnicalClubs.css"; // reuse same styles for consistent theme

const StudentClubView = () => {
  const { clubName } = useParams();
  const [clubInfo, setClubInfo] = useState(null);
  const [projects, setProjects] = useState([]);
  const [events, setEvents] = useState([]);
  const [recruitments, setRecruitments] = useState([]);
  const [activeTab, setActiveTab] = useState("info");

  useEffect(() => {
    const fetchClubDetails = async () => {
      try {
        const [clubRes, projRes, eventRes, recruitRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/clubs/${clubName}`),
          axios.get(`http://localhost:5000/api/projects/${clubName}`),
          axios.get(`http://localhost:5000/api/events/${clubName}`),
          axios.get(`http://localhost:5000/api/recruitments/${clubName}`),
        ]);

        setClubInfo(clubRes.data);
        setProjects(projRes.data || []);
        setEvents(eventRes.data || []);
        setRecruitments(recruitRes.data || []);
      } catch (error) {
        console.error("Failed to load club details:", error);
      }
    };

    fetchClubDetails();
  }, [clubName]);

  if (!clubInfo) return <p>Loading club details...</p>;

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>{clubInfo.name}</h1>
        <p className="club-tagline">{clubInfo.tagline}</p>
      </header>

      {/* Tabs */}
      <div className="tab-bar">
        {["info", "projects", "events", "recruitments"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active-tab" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Club Info */}
      {activeTab === "info" && (
        <div className="content-box">
          <h2>About {clubInfo.name}</h2>
          <p>{clubInfo.description}</p>
          <p>
            <strong>Founded:</strong> {clubInfo.foundedYear || "—"}
          </p>
          <p>
            <strong>Domains:</strong> {clubInfo.domains?.join(", ") || "—"}
          </p>
        </div>
      )}

      {/* Projects */}
      {activeTab === "projects" && (
        <div className="content-box">
          <h2>Projects</h2>
          {projects.length === 0 ? (
            <p>No projects yet.</p>
          ) : (
            <div className="project-grid">
              {projects.map((p, i) => (
                <div key={i} className="project-card enhanced-card">
                  <div className="project-card-header">
                    <h3>{p.title}</h3>
                    <span className={`status-tag ${p.status?.toLowerCase()}`}>
                      {p.status}
                    </span>
                  </div>
                  <p>{p.description}</p>
                  <p>
                    <strong>Tech Stack:</strong> {p.techStack}
                  </p>
                  <p>
                    <strong>Year:</strong> {p.year}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Events */}
      {activeTab === "events" && (
        <div className="content-box">
          <h2>Events</h2>
          {events.length === 0 ? (
            <p>No events available.</p>
          ) : (
            <div className="project-grid">
              {events.map((e, i) => (
                <div key={i} className="project-card enhanced-card">
                  <h3>{e.name}</h3>
                  <p>{e.description}</p>
                  <p>
                    📅 {new Date(e.date).toLocaleDateString()} — 📍 {e.venue}
                  </p>
                  {e.url && (
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="event-link"
                    >
                      View Details
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Recruitments */}
      {activeTab === "recruitments" && (
        <div className="content-box">
          <h2>Recruitments</h2>
          {recruitments.length === 0 ? (
            <p>No active recruitments right now.</p>
          ) : (
            <div className="project-grid">
              {recruitments.map((r, i) => (
                <div key={i} className="project-card enhanced-card">
                  <h3>{r.role}</h3>
                  <p>{r.description}</p>
                  <p>
                    🗓️ Deadline: {new Date(r.deadline).toLocaleDateString()}
                  </p>
                  <p>
                    📩 Apply via:{" "}
                    <a href={r.link} target="_blank" rel="noreferrer">
                      {r.link}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentClubView;
