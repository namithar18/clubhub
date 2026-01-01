// src/ClubRecruitments.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useLocation } from "react-router-dom";

const ClubRecruitments = ({ isClubMember = false }) => {
  const { clubName: urlClubName } = useParams();
  const location = useLocation();
  
  // Get clubName from URL params OR from location state
  const clubName = urlClubName || location.state?.clubName || location.state?.club?.name;
  
  const [recruitments, setRecruitments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecruitments = async () => {
      if (!clubName) {
        console.error("❌ No club name provided");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://localhost:5000/api/recruitments/${clubName}`);
        setRecruitments(res.data);
      } catch (err) {
        console.error("❌ Failed to load recruitments:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecruitments();
  }, [clubName]);

  if (loading) { 
    return <div className="p-6">Loading recruitments...</div>;
  }

  if (!clubName) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Error</h2>
        <p>No club selected. Please go back and select a club.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">
        Recruitment Updates - {clubName}
      </h2>
      {!isClubMember ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recruitments.length === 0 ? (
            <p>No active recruitments right now.</p>
          ) : (
            recruitments.map((rec) => (
              <div key={rec._id} className="p-4 bg-white shadow rounded-xl">
                <h3 className="text-lg font-bold">{rec.domain}</h3>
                <p className="text-sm text-gray-600">{rec.description}</p>
                <p className="text-sm mt-1">
                  <strong>Mode:</strong> {rec.mode || "Not specified"}
                </p>
                <p className="text-sm mt-1">
                  <strong>Deadline:</strong> {rec.lastDate || "Not specified"}
                </p>
                {rec.url && (
                  <a
                    href={rec.url.startsWith('http') ? rec.url : `https://${rec.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline text-sm"
                  >
                    Apply Here →
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      ) : (
        <p>Club member edit mode active</p>
      )}
    </div>
  );
};

export default ClubRecruitments;