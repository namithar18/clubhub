// src/club_info.jsx
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "./club_info.css";
import axios from "axios";

const ClubDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clubName: paramClubName } = useParams();
  const token = localStorage.getItem("token");
  // ✅ Determine the correct club name
  const storedClubName = localStorage.getItem("clubName");
  const clubName = paramClubName || location.state?.clubName || storedClubName || "Unknown Club";
  console.log("📘 Active club:", clubName);

  const [activeTab, setActiveTab] = useState("info");

  // 🔹 Club info state
  const [clubInfo, setClubInfo] = useState({
    tagline: "",
    description: "",
    foundedYear: "2020",
    domains: [],
  });

  // 🔹 Project state
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    status: "Ongoing",
    techStack: "",
    year: "",
  });
  const [showProjectForm, setShowProjectForm] = useState(false);

  // 🔹 Event state
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({
    name: "",
    description: "",
    date: "",
    venue: "",
    eligibility: "",
    url: "",
  });
  const [showEventForm, setShowEventForm] = useState(false);

  // 🔹 Recruitment state
  const [recruitments, setRecruitments] = useState([]);
  const [newRecruitment, setNewRecruitment] = useState({
    mode: "online",
    venue: "",
    time: "",
    domain: "",
    url: "",
    lastDate: "",
    description: "",
  });
  const [showRecruitmentForm, setShowRecruitmentForm] = useState(false);

  // 🧠 Fetch club info, projects, events, recruitments
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!clubName || clubName === "Unknown Club") return;

    const fetchData = async () => {
      try {
        const [clubRes, projRes, eventRes, recruitRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/clubs/${clubName}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`http://localhost:5000/api/projects/${clubName}`),
          axios.get(`http://localhost:5000/api/events/${clubName}`),
          axios.get(`http://localhost:5000/api/recruitments/${clubName}`),
        ]);

        setClubInfo(clubRes.data || {});
        setProjects(projRes.data || []);
        setEvents(eventRes.data || []);
        setRecruitments(recruitRes.data || []);
      } catch (err) {
        console.error("❌ Error fetching club data:", err);
      }
    };
    fetchData();
  }, [clubName]);

  // 🔸 Save club info
  const handleSaveInfo = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:5000/api/clubs/${clubName}`, clubInfo, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ Club info updated successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to update club info.");
    }
  };

  // 🔸 Project Handlers
  const handleProjectInput = (e) => {
    const { name, value } = e.target;
    setNewProject((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProject = async (e) => {
  e.preventDefault();
  if (!newProject.title.trim()) return alert("Enter project title!");
  try {
    const token = localStorage.getItem("token");
    const payload = { ...newProject, clubName };

    const res = await axios.post(
      `http://localhost:5000/api/projects/${clubName}`,
      payload,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const added = res.data.project || res.data;
    setProjects((prev) => [...prev, added]);
    setNewProject({
      title: "",
      description: "",
      status: "Ongoing",
      techStack: "",
      year: "",
    });
    setShowProjectForm(false);
    alert("✅ Project added!");
  } catch (err) {
    console.error("❌ Project add failed:", err.response?.data || err.message);
    alert(`❌ Could not add project: ${err.response?.data?.message || err.message}`);
  }
};



  // 🔸 Event Handlers
  const handleEventInput = (e) => {
    const { name, value } = e.target;
    setNewEvent((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddEvent = async (e) => {
  e.preventDefault();
  if (!newEvent.name.trim() || !newEvent.date)
    return alert("Please fill in event name and date!");

  try {
    const token = localStorage.getItem("token");
    const payload = { ...newEvent, clubName };
    const res = await axios.post(
      `http://localhost:5000/api/events/${clubName}`,
      payload,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setEvents((prev) => [...prev, res.data.event || res.data]);
    setNewEvent({
      name: "",
      description: "",
      date: "",
      venue: "",
      eligibility: "",
      url: "",
    });
    setShowEventForm(false);
    alert("✅ Event added successfully!");
  } catch (err) {
    console.error("❌ Event add failed:", err.response?.data || err);
    alert("❌ Failed to add event.");
  }
};

  const handleDeleteEvent = async (id) => {
  if (!window.confirm("Are you sure you want to delete this event?")) return;
  try {
    await axios.delete(`http://localhost:5000/api/events/${id}`);
    setEvents((prev) => prev.filter((e) => e._id !== id));
    alert("🗑️ Event deleted successfully!");
  } catch (err) {
    console.error("❌ Delete event failed:", err.response?.data || err);
    alert("❌ Failed to delete event.");
  }
};


  // 🔸 Recruitment Handlers
  const handleRecruitmentInput = (e) => {
    const { name, value } = e.target;
    setNewRecruitment((prev) => ({ ...prev, [name]: value }));
  };

 // handle add recruitment
const handleAddRecruitment = async (e) => {
  e.preventDefault();
  try {
    const token = localStorage.getItem("token");
    const res = await axios.post(
      `http://localhost:5000/api/recruitments/${clubName}`,
      newRecruitment,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setRecruitments(res.data); // ✅ update entire list
    setNewRecruitment({
      domain: "",
      description: "",
      mode: "",
      venue: "",
      time: "",
      url: "",
      lastDate: "",
    });
    setShowRecruitmentForm(false);
    alert("✅ Recruitment added!");
  } catch (err) {
    console.error("❌ Add recruitment failed:", err.response?.data || err);
    alert("❌ Failed to add recruitment");
  }
};

// handle delete recruitment
const handleDeleteRecruitment = async (id) => {
  if (!window.confirm("Are you sure you want to delete this recruitment?")) return;
  try {
    const res = await axios.delete(
      `http://localhost:5000/api/recruitments/${id}/${clubName}`
    );
    setRecruitments(res.data); // ✅ update entire list
    alert("🗑️ Recruitment deleted successfully!");
  } catch (err) {
    console.error("❌ Error deleting recruitment:", err);
    alert("Failed to delete recruitment");
  }
};


  const handleLogout = () => navigate("/");

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>{clubName} Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* Tabs */}
      <div className="tab-bar">
        {["info", "events", "projects", "recruitment", "workspace"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active-tab" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* INFO */}
      {activeTab === "info" && (
        <div className="content-box">
          <h2>Club Information</h2>
          <form onSubmit={handleSaveInfo}>
            <label>Tagline</label>
            <input
              name="tagline"
              value={clubInfo.tagline}
              onChange={(e) =>
                setClubInfo({ ...clubInfo, tagline: e.target.value })
              }
            />
            <label>Description</label>
            <textarea
              name="description"
              value={clubInfo.description}
              onChange={(e) =>
                setClubInfo({ ...clubInfo, description: e.target.value })
              }
            />
            <label>Domains</label>
            <input
              type="text"
              value={clubInfo.domains?.join(", ") || ""}
              onChange={(e) =>
                setClubInfo({
                  ...clubInfo,
                  domains: e.target.value.split(",").map((d) => d.trim()),
                })
              }
            />
            <button className="save-btn" type="submit">
              Save Info
            </button>
          </form>
        </div>
      )}

      {/* PROJECTS */}
      {activeTab === "projects" && (
        <div className="content-box">
          <h2>Manage Projects</h2>
          {!showProjectForm ? (
            <button
              className="add-project-btn"
              onClick={() => setShowProjectForm(true)}
            >
              ➕ Add Project
            </button>
          ) : (
            <form onSubmit={handleAddProject} className="project-form">
              <input
                name="title"
                placeholder="Project Title"
                value={newProject.title}
                onChange={handleProjectInput}
              />
              <textarea
                name="description"
                placeholder="Project Description"
                value={newProject.description}
                onChange={handleProjectInput}
              />
              <select
                name="status"
                value={newProject.status}
                onChange={handleProjectInput}
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
              <input
                name="techStack"
                placeholder="Tech Stack"
                value={newProject.techStack}
                onChange={handleProjectInput}
              />
              <input
                name="year"
                placeholder="Year"
                value={newProject.year}
                onChange={handleProjectInput}
              />
              <button className="save-btn" type="submit">
                Save
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowProjectForm(false)}
              >
                Cancel
              </button>
            </form>
          )}

          <div className="project-grid">
            {projects.map((p, i) => (
              <div key={i} className="project-card enhanced-card">
                <div className="project-card-header">
                  <h3>{p.title}</h3>
                  <span className={`status-tag ${p.status?.toLowerCase()}`}>
                    {p.status}
                  </span>
                </div>
                <p className="project-desc">{p.description}</p>
                <p>
                  <b>Tech Stack:</b> {p.techStack || "Not specified"}
                </p>
                <p>
                  <b>Year:</b> {p.year || "N/A"}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EVENTS */}
      {activeTab === "events" && (
        <div className="content-box">
          <h2>Manage Events</h2>
          {!showEventForm ? (
            <button
              className="add-project-btn"
              onClick={() => setShowEventForm(true)}
            >
              ➕ Add Event
            </button>
          ) : (
            <form onSubmit={handleAddEvent} className="event-form">
              <input
                name="name"
                placeholder="Event Name"
                value={newEvent.name}
                onChange={handleEventInput}
              />
              <textarea
                name="description"
                placeholder="Description"
                value={newEvent.description}
                onChange={handleEventInput}
              />
              <input
                type="date"
                name="date"
                value={newEvent.date}
                onChange={handleEventInput}
              />
              <input
                name="venue"
                placeholder="Venue"
                value={newEvent.venue}
                onChange={handleEventInput}
              />
              <input
                name="eligibility"
                placeholder="Eligibility"
                value={newEvent.eligibility}
                onChange={handleEventInput}
              />
              <input
                name="url"
                placeholder="Event URL"
                value={newEvent.url}
                onChange={handleEventInput}
              />
              <button className="save-btn" type="submit">
                Save
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowEventForm(false)}
              >
                Cancel
              </button>
            </form>
          )}

          <div className="project-grid">
            {events.map((e, i) => (
              <div key={i} className="project-card enhanced-card">
                <h3>{e.name}</h3>
                <p>{e.description}</p>
                <p>📅 {new Date(e.date).toLocaleDateString()}</p>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteEvent(e._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RECRUITMENTS */}
      {activeTab === "recruitment" && (
        <div className="content-box">
          <h2>Manage Recruitments</h2>
          {!showRecruitmentForm ? (
            <button
              className="add-project-btn"
              onClick={() => setShowRecruitmentForm(true)}
            >
              ➕ Add Recruitment
            </button>
          ) : (
            <form onSubmit={handleAddRecruitment} className="project-form">
              <select
                name="mode"
                value={newRecruitment.mode}
                onChange={handleRecruitmentInput}
              >
                <option value="online">Online</option>
                <option value="offline">Offline</option>
              </select>
              {newRecruitment.mode === "offline" && (
                <>
                  <input
                    name="venue"
                    placeholder="Venue"
                    value={newRecruitment.venue}
                    onChange={handleRecruitmentInput}
                  />
                  <input
                    name="time"
                    placeholder="Time"
                    value={newRecruitment.time}
                    onChange={handleRecruitmentInput}
                  />
                </>
              )}
              <input
                name="domain"
                placeholder="Domain"
                value={newRecruitment.domain}
                onChange={handleRecruitmentInput}
              />
              <input
                name="url"
                placeholder="Recruitment Link"
                value={newRecruitment.url}
                onChange={handleRecruitmentInput}
              />
              <input
                type="date"
                name="lastDate"
                value={newRecruitment.lastDate}
                onChange={handleRecruitmentInput}
              />
              <textarea
                name="description"
                placeholder="Description"
                value={newRecruitment.description}
                onChange={handleRecruitmentInput}
              />
              <button className="save-btn" type="submit">
                Save
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowRecruitmentForm(false)}
              >
                Cancel
              </button>
            </form>
          )}

          <div className="project-grid">
            {recruitments.length === 0 ? (
              <p>No recruitments yet.</p>
            ) : (
              recruitments.map((rec) => (
                <div key={rec._id} className="project-card enhanced-card">
                  <h3>{rec.domain}</h3>
                  <p>
                    <b>Mode:</b> {rec.mode}
                  </p>
                  {rec.mode === "offline" && (
                    <>
                      <p>
                        <b>Venue:</b> {rec.venue}
                      </p>
                      <p>
                        <b>Time:</b> {rec.time}
                      </p>
                    </>
                  )}
                  <p>
                    <b>Link:</b>{" "}
                    <a href={rec.url} target="_blank" rel="noreferrer">
                      {rec.url}
                    </a>
                  </p>
                  <p>
                    <b>Last Date:</b> {rec.lastDate}
                  </p>
                  <p>{rec.description}</p>
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteRecruitment(rec._id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* WORKSPACE */}
      {activeTab === "workspace" && (
        <div className="content-box">
          <h2>Club Workspace</h2>
          <p>Coming soon...</p>
        </div>
      )}
    </div>
  );
};

export default ClubDashboard;
