import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import RoleSelection from "./RoleSelection.jsx";          // 🆕 Landing page
import ClubLogin from "./clublogin.jsx";
import ClubDashboard from "./club_info.jsx";

import ClubCategories from "./Clubs/ClubCategories.jsx";
import TechnicalClubs from "./Clubs/TechnicalClubs.jsx";
import SportsClubs from "./Clubs/SportsClubs.jsx";
import CulturalClubs from "./Clubs/CulturalClubs.jsx";
import FavouritesPage from "./FavouritesPage.jsx";
import ClubHomePage from "./ClubHomePage.jsx";
import ClubRecruitments from "./ClubRecruitments.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <Routes>
          {/* 🏠 Landing Page */}
          <Route path="/" element={<RoleSelection />} />

          {/* 👥 Club Member Flow */}
          <Route path="/club-login" element={<ClubLogin />} />
          <Route path="/dashboard" element={<ClubDashboard />} />
          <Route path="/club/:clubName" element={<ClubDashboard />} />

          {/* 🎓 Student Flow */}
          <Route path="/student-home" element={<ClubCategories />} />
          <Route path="/technical-clubs" element={<TechnicalClubs />} />
          <Route path="/sports-clubs" element={<SportsClubs />} />
          <Route path="/cultural-clubs" element={<CulturalClubs />} />
          <Route path="/favourites" element={<FavouritesPage />} />
          <Route path="/club" element={<ClubHomePage />} />
          <Route
            path="/recruitments"
            element={<ClubRecruitments isClubMember={false} />}
          />
          <Route
            path="/club/:clubName/recruitments"
            element={<ClubRecruitments isClubMember={true} />}
          />

        </Routes>
      </FavoritesProvider>
    </BrowserRouter>
  </React.StrictMode>
);
