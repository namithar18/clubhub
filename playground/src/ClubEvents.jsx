// src/ClubEvents.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ClubEvents.css";

const ClubEvents = ({ club }) => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (!club?.name) return;
    const fetchEvents = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/events/${club.name}`);
        setEvents(res.data);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };
    fetchEvents();
  }, [club]);

  // 🧠 Categorize events by date
  const today = new Date().toISOString().split("T")[0];
  const ongoingEvents = events.filter(e => e.date >= today);
  const pastEvents = events.filter(e => e.date < today);

  return (
    <div className="club-events-page">
      <h1 className="club-events-title">{club.name} Events</h1>
      <p className="club-events-subtitle">
        Explore upcoming, ongoing, and past events organized by {club.name}.
      </p>

      <div className="club-events-section">
        <h2>🎯 Ongoing / Upcoming Events</h2>
        <div className="club-events-grid">
          {ongoingEvents.length > 0 ? (
            ongoingEvents.map((event, index) => (
              <div key={index} className="club-event-card">
                <h3>{event.name}</h3>
                <p>{event.description}</p>
                <p><b>Date:</b> {new Date(event.date).toLocaleDateString()}</p>
                <p><b>Venue:</b> {event.venue || "TBD"}</p>
              </div>
            ))
          ) : (
            <p className="no-events">No ongoing or upcoming events right now.</p>
          )}
        </div>
      </div>

      <div className="club-events-section">
        <h2>⏳ Completed Events</h2>
        <div className="club-events-grid">
          {pastEvents.length > 0 ? (
            pastEvents.map((event, index) => (
              <div key={index} className="club-event-card past">
                <h3>{event.name}</h3>
                <p>{event.description}</p>
                <p><b>Date:</b> {new Date(event.date).toLocaleDateString()}</p>
                <p><b>Venue:</b> {event.venue || "TBD"}</p>
              </div>
            ))
          ) : (
            <p className="no-events">No completed events yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClubEvents;
