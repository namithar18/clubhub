import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ClubHomePage.css";
import axios from "axios";
import ClubProjects from "./ClubProjects";
import ClubEvents from "./ClubEvents";

const ClubHomePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const clubName = location.state?.club?.name; // club name passed from previous page
  const [activeTab, setActiveTab] = useState("home");
  const [club, setClub] = useState(null);

  useEffect(() => {
    const fetchClub = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/clubs/${clubName}`);
        setClub(res.data);
      } catch (err) {
        console.error("Error fetching club:", err);
      }
    };
    if (clubName) fetchClub();
  }, [clubName]);

  if (!club) {
    return (
      <div className="club-homepage">
        <h2>Loading...</h2>
        <p>No club data found. Please go back and select a club.</p>
        <button onClick={() => navigate(-1)} className="back-btn">
          ← Back
        </button>
      </div>
    );
  }

  const getTagline = (clubName) => {
    if (["Epsilon", "QForest", "PES Robotics", "Pixelate"].includes(clubName))
      return "Advancing Technology for Humanity";
    if (
      [
        "Mastadon Basketball Women",
        "PESU Shuttlers Men",
        "PESU Shuttlers Women",
        "Mastadon Kabaddi",
      ].includes(clubName)
    )
      return "Fueling Passion, Discipline, and Team Spirit";
    if (["Pitch Please", "Fantom", "TEDx PESU", "Saarang"].includes(clubName))
      return "Where Art Meets Expression and Culture Comes Alive";
    return "Empowering Students to Excel Beyond Boundaries";
  };

  return (
    <div className="club-homepage">
      {/* Header */}
      <div className="club-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1>
          {club.emoji} {club.name}
        </h1>
        <p>{club.tagline || getTagline(club.name)}</p>
      </div>

      {/* Club info */}
      <div className="club-info">
        <span>👥 {club.members || "N/A"} Members</span>
        <span>📅 Founded {club.foundedYear || "2010"}</span>
      </div>

      <p>{club.description}</p>

      {/* ✅ Tabs */}
      <div className="tabs">
  {["home", "events", "projects", "team", "recruitment"].map((tab) => (
    <button
      key={tab}
      className={activeTab === tab ? "tab active" : "tab"}
      onClick={() => {
        if (tab === "recruitment") {
          navigate("/recruitments", { state: { clubName: club.name } });
        } else {
          setActiveTab(tab);
        }
      }}
    >
      {tab.charAt(0).toUpperCase() + tab.slice(1)}
    </button>
  ))}
</div>


      {/* ✅ Tab content */}
      <div className="tab-content">
        {activeTab === "home" && (
          <div className="home-tab">
            <h2>About Us</h2>
            <p>{club.about}</p>

            <h3>Our Domains</h3>
            <div className="domains">
              {(club.domains || club.tags || []).map((tag, i) => (
                <span key={i} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ✅ New: Events tab */}
        {activeTab === "events" && <ClubEvents club={club} />}

        {/* Projects tab */}
        {activeTab === "projects" && <ClubProjects club={club} />}
      </div>
    </div>
  );
};

export default ClubHomePage;
