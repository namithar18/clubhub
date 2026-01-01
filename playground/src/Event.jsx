import React, { useState, useEffect } from "react";
import "./Clubs/TechnicalClubs.css";
import axios from "axios";

function Event({ club }) {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [newEvent, setNewEvent] = useState({
    name: "",
    description: "",
    date: "",
    venue: "",
    eligibility: "",
    url: "",
  });

  // ✅ Fetch all events of the logged-in club only
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/events/${club.name}`);
        setEvents(res.data);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };

    if (club?.name) fetchEvents();
  }, [club]);

  const handleChange = (e) => {
    setNewEvent({ ...newEvent, [e.target.name]: e.target.value });
  };

  // ✅ Add new event to MongoDB (club-specific)
  const handleAddEvent = async () => {
    if (!newEvent.name || !newEvent.date) {
      alert("Please enter at least the event name and date!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/events", {
        ...newEvent,
        clubName: club.name, // ensure event belongs to current club
      });

      if (response.status === 201) {
        alert("✅ Event added successfully!");
        setEvents([...events, response.data]);
        setNewEvent({
          name: "",
          description: "",
          date: "",
          venue: "",
          eligibility: "",
          url: "",
        });
        setShowForm(false);
      } else {
        alert("❌ Failed to add event. Try again.");
      }
    } catch (error) {
      console.error("Error adding event:", error);
      alert("⚠️ Could not connect to server.");
    }
  };

  // 🗑️ Delete event
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      const res = await axios.delete(`http://localhost:5000/api/events/${id}`);
      if (res.status === 200) {
        setEvents(events.filter((e) => e._id !== id));
        alert("🗑️ Event deleted successfully!");
      }
    } catch (err) {
      console.error("Error deleting event:", err);
      alert("❌ Failed to delete event.");
    }
  };

  // 📅 Categorize events
  const today = new Date().toISOString().split("T")[0];
  const categorizeEvents = (event) => (event.date < today ? "past" : "ongoing");

  const groupedEvents = {
    ongoing: events.filter((e) => categorizeEvents(e) === "ongoing"),
    past: events.filter((e) => categorizeEvents(e) === "past"),
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">{club.name} Dashboard</h1>

      <div className="tab-container">
        <button className="tab active">Club Info</button>
        <button className="tab active">Events</button>
        <button className="tab">Projects</button>
        <button className="tab">Workspace</button>
        <button className="logout-btn">Logout</button>
      </div>

      <div className="event-section">
        <div className="event-header">
          <h2>Manage Events</h2>
          <p>Add, edit, or remove club events</p>
          <button className="add-event-btn" onClick={() => setShowForm(!showForm)}>
            Add New Event
          </button>
        </div>

        {showForm && (
          <div className="event-form">
            <input
              type="text"
              name="name"
              placeholder="Event Name"
              value={newEvent.name}
              onChange={handleChange}
            />
            <textarea
              name="description"
              placeholder="Event Description"
              value={newEvent.description}
              onChange={handleChange}
            />
            <input
              type="date"
              name="date"
              value={newEvent.date}
              onChange={handleChange}
            />
            <input
              type="text"
              name="venue"
              placeholder="Venue"
              value={newEvent.venue}
              onChange={handleChange}
            />
            <input
              type="text"
              name="eligibility"
              placeholder="Eligibility"
              value={newEvent.eligibility}
              onChange={handleChange}
            />
            <input
              type="url"
              name="url"
              placeholder="Event URL (optional)"
              value={newEvent.url}
              onChange={handleChange}
            />
            <button className="save-btn" onClick={handleAddEvent}>
              Save Event
            </button>
          </div>
        )}

        <div className="event-lists">
          {["ongoing", "past"].map((category) => (
            <div key={category} className="event-category">
              <h3>{category.charAt(0).toUpperCase() + category.slice(1)} Events</h3>
              {groupedEvents[category].length === 0 ? (
                <p className="empty-msg">No {category} events.</p>
              ) : (
                groupedEvents[category].map((event) => (
                  <div key={event._id} className="event-card">
                    <h4>{event.name}</h4>
                    <p>{event.description}</p>
                    <p>📅 <b>Date:</b> {event.date}</p>
                    <p>📍 <b>Venue:</b> {event.venue}</p>
                    <p>👥 <b>Eligibility:</b> {event.eligibility}</p>
                    {event.url && (
                      <p>
                        🔗{" "}
                        <a href={event.url} target="_blank" rel="noreferrer">
                          Event Link
                        </a>
                      </p>
                    )}
                    <button className="delete-btn" onClick={() => handleDelete(event._id)}>
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Event;
