import React from "react";
import { useNavigate } from "react-router-dom";
import { Users, GraduationCap } from "lucide-react";
import "./RoleSelection.css";

const RoleSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="role-selection-container">
      <div className="role-content">
        <h1 className="main-title">PES University Clubs</h1>
        <p className="subtitle">
          Connect, Collaborate, and Create Amazing Experiences
        </p>

        <div className="role-cards">
          {/* Club Member Card */}
          <div className="role-card">
            <div className="icon-box blue">
              <Users size={40} />
            </div>
            <h2>Club Member</h2>
            <p>Manage your club, update events, and collaborate with your team.</p>
            <button
              className="blue-btn"
              onClick={() => navigate("/club-login")}
            >
              Login
            </button>
          </div>

          {/* Student Card */}
          <div className="role-card">
            <div className="icon-box orange">
              <GraduationCap size={40} />
            </div>
            <h2>Student</h2>
            <p>Explore clubs, discover events, and find your community.</p>
            <button
              className="orange-btn"
              onClick={() => navigate("/student-home")}
            >
              Browse Clubs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
