import React from "react";
import { Routes, Route } from "react-router-dom"; // Don't wrap this in <Router>
import Profile from "../auth/Profile";
import Habits from "../Habits/Habits";
import Favorites from "../Favorites/Favorites";

const Dashboard = () => {
  return (
    <div>
     
        <Route path="/profile" element={<Profile />} />
        <Route path="/habits" element={<Habits />} />
        <Route path="/favorites" element={<Favorites />} />
    
    </div>
  );
};

export default Dashboard;
