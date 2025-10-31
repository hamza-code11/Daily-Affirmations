// src/App.jsx
import React, { useState } from "react";
import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import SignIn from "./components/auth/SignIn";
import SignUp from "./components/auth/SignUp";
import PrivateRoute from "./components/PrivateRoute";
import { useAuth } from "./hooks/useAuth";
import SignOutBtn from "../src/components/auth/SignOutBtn";
import Affirmations from "./components/affirmations/Affirmations";
import Favorites from "./components/Favorites/Favorites";
import Home from "./components/Home/Home";
import Habits from "./components/Habits/Habits";
import Profile from "./components/auth/Profile";
import { 
  FiHome, 
  FiHeart, 
  FiTarget, 
  FiUser, 
  FiLogOut,
  FiMenu,
  FiX,
  FiSun,
  FiAward
} from "react-icons/fi";
import { MdSpa, MdPsychology } from "react-icons/md";
import "./App.css";

// Public pages wrapper (no navbar)
function PublicLayout({ children }) {
  return (
    <div className="public-layout">
      <div className="public-background">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
      </div>
      {children}
    </div>
  );
}

// ✅ Enhanced Private pages navbar layout
function PrivateLayout({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home", icon: <FiHome /> },
    { path: "/affirmations", label: "Affirmations", icon: <MdPsychology /> },
    { path: "/favorites", label: "Favorites", icon: <FiHeart /> },
    { path: "/habits", label: "Tracker", icon: <FiTarget /> },
  ];

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="private-layout">
      {/* Enhanced Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo/Brand */}
          <div className="navbar-brand">
            <MdSpa className="brand-icon" />
            <span className="brand-text">MindfulDaily</span>
          </div>

          {/* Desktop Navigation */}
          <div className="navbar-links">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${isActiveRoute(item.path) ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.label}</span>
                {isActiveRoute(item.path) && <div className="active-indicator" />}
              </Link>
            ))}
          </div>

          {/* User Section */}
          <div className="navbar-user">
            <div className="user-info">
              <div className="user-avatar">
                {user?.email?.charAt(0).toUpperCase()}
              </div>
              <div className="user-details">
                <span className="user-name">Welcome back!</span>
                <span className="user-email">{user?.email}</span>
              </div>
            </div>
            <div className="signout-wrapper">
              <SignOutBtn />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-content">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`mobile-nav-link ${isActiveRoute(item.path) ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">{item.icon}</span>
                <span className="mobile-nav-text">{item.label}</span>
                {isActiveRoute(item.path) && <div className="mobile-active-indicator" />}
              </Link>
            ))}
            <div className="mobile-user-section">
              <div className="mobile-user-info">
                <div className="mobile-user-avatar">
                  {user?.email?.charAt(0).toUpperCase()}
                </div>
                <div className="mobile-user-details">
                  <span className="mobile-user-email">{user?.email}</span>
                </div>
              </div>
              <div className="mobile-signout">
                <SignOutBtn />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return (
    <div className="loading-screen">
      <div className="loading-spinner">
        <MdSpa className="spinner-icon" />
      </div>
      <p className="loading-text">Loading your mindfulness journey...</p>
    </div>
  );

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/signin"
        element={
          !user ? (
            <PublicLayout>
              <SignIn />
            </PublicLayout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/signup"
        element={
          !user ? (
            <PublicLayout>
              <SignUp />
            </PublicLayout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      {/* ✅ Private Routes */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <PrivateLayout>
              <Home />
            </PrivateLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/affirmations"
        element={
          <PrivateRoute>
            <PrivateLayout>
              <Affirmations />
            </PrivateLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/favorites"
        element={
          <PrivateRoute>
            <PrivateLayout>
              <Favorites />
            </PrivateLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/habits"
        element={
          <PrivateRoute>
            <PrivateLayout>
              <Habits />
            </PrivateLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <PrivateLayout>
              <Profile />
            </PrivateLayout>
          </PrivateRoute>
        }
      />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}