// src/components/Home/Home.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { db } from "../../services/firebase";
import {
  collection,
  query,
  where,
  onSnapshot
} from "firebase/firestore";
import SignOutBtn from "../auth/SignOutBtn";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiTrendingUp, 
  FiTarget, 
  FiStar, 
  FiUser, 
  FiBarChart2, 
  FiHeart,
  FiCalendar,
  FiAward,
  FiActivity,
  FiChevronRight,
  FiSun,
  FiCheckCircle,
  FiArrowUp,
  FiArrowDown,
  FiSettings,
  FiLogOut,
  FiEye,
  FiClock
} from "react-icons/fi";
import { 
  MdEmojiEvents,
  MdPsychology,
  MdSelfImprovement,
  MdAnalytics,
  MdOutlineWaterDrop,
  MdOutlineSpa
} from "react-icons/md";
import "./Home.css";

export default function Home() {
  const { user } = useAuth();
  const [habits, setHabits] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // ✅ Update current time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // ✅ Fetch favorite affirmations
  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "favorites"),
      where("userId", "==", user.uid)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setFavorites(data);
    });
    return () => unsubscribe();
  }, [user]);

  // ✅ Fetch habits
  useEffect(() => {
    if (!user) return;
    const habitsRef = collection(db, "users", user.uid, "habits");
    const unsubscribe = onSnapshot(habitsRef, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setHabits(data);
    });
    return () => unsubscribe();
  }, [user]);

  // ✅ Completed Dates
  const getCompletedDates = () => {
    return habits
      .filter((h) => h.completed === true && h.date)
      .map((h) => h.date.toDate().toISOString().split("T")[0]);
  };

  // ✅ Calculate Streak
  const calculateStreak = () => {
    const dates = getCompletedDates();
    if (dates.length === 0) return 0;
    const sorted = dates.sort((a, b) => new Date(b) - new Date(a));
    let streak = 1;
    let prev = new Date(sorted[0]);
    for (let i = 1; i < sorted.length; i++) {
      const curr = new Date(sorted[i]);
      const diff = (prev - curr) / (1000 * 60 * 60 * 24);
      if (diff === 1) streak++;
      else break;
      prev = curr;
    }
    return streak;
  };

  const currentStreak = calculateStreak();
  const completedHabits = getCompletedDates().length;
  const favoriteCount = favorites.length;

  // Calculate metrics
  const progressPercentage = Math.min(100, Math.round((completedHabits / 50) * 100));
  const streakProgress = Math.min(100, Math.round((currentStreak / 30) * 100));
  const consistencyScore = Math.min(100, Math.round((currentStreak / 7) * 100 * 0.85));
  const engagementRate = Math.min(100, Math.round((favoriteCount / 20) * 100 * 0.92));

  // Enhanced chart data
  const monthlyData = [
    { name: "Jan", habits: 12, mood: 4, progress: 45 },
    { name: "Feb", habits: 18, mood: 5, progress: 62 },
    { name: "Mar", habits: 15, mood: 4, progress: 58 },
    { name: "Apr", habits: 22, mood: 5, progress: 75 },
    { name: "May", habits: 25, mood: 5, progress: 82 },
    { name: "Jun", habits: 28, mood: 5, progress: 88 },
    { name: "Jul", habits: 32, mood: 5, progress: 95 },
    { name: "Aug", habits: 30, mood: 4, progress: 92 },
    { name: "Sep", habits: 35, mood: 5, progress: 98 },
    { name: "Oct", habits: 38, mood: 5, progress: 100 },
    { name: "Nov", habits: 42, mood: 5, progress: 105 },
    { name: "Dec", habits: 45, mood: 5, progress: 112 }
  ];

  const weeklyData = [
    { name: "Mon", habits: 5, mood: 4 },
    { name: "Tue", habits: 8, mood: 5 },
    { name: "Wed", habits: 6, mood: 3 },
    { name: "Thu", habits: 9, mood: 5 },
    { name: "Fri", habits: 7, mood: 4 },
    { name: "Sat", habits: 10, mood: 5 },
    { name: "Sun", habits: 12, mood: 5 }
  ];

  const moodData = [
    { name: "Positive", value: 65, color: "#10B981" },
    { name: "Neutral", value: 25, color: "#F59E0B" },
    { name: "Negative", value: 10, color: "#EF4444" }
  ];

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <motion.div
      className="dashboard-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Light Background Elements */}
      <div className="background-elements">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-grid"></div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        
        {/* Enhanced Header Section */}
        <motion.header 
          className="dashboard-header"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-main">
            <div className="welcome-section">
              <motion.div 
                className="greeting-badge"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <FiSun className="greeting-icon" />
                <span>{getGreeting()}</span>
              </motion.div>
              <motion.h1 
                className="welcome-title"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Welcome back, <span className="highlight">{user?.email?.split('@')[0]}</span>!
              </motion.h1>
              <motion.p 
                className="welcome-subtitle"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Here's your mindfulness journey overview for {currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </motion.p>
            </div>
            <motion.div 
              className="header-widgets"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              <div className="time-widget">
                <FiClock className="widget-icon" />
                <div className="widget-content">
                  <div className="widget-value">{formatTime(currentTime)}</div>
                  <div className="widget-label">Current Time</div>
                </div>
              </div>
              <div className="streak-widget">
                <MdOutlineSpa className="widget-icon" />
                <div className="widget-content">
                  <div className="widget-value">{currentStreak}</div>
                  <div className="widget-label">Day Streak</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.header>

        {/* New Cards Design - Clean & Modern */}
        <motion.section 
          className="stats-grid-main"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {/* Completed Habits Card */}
          <motion.div
            className="stat-card modern-card"
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="card-header">
              <div className="card-icon-wrapper blue">
                <FiCheckCircle className="card-icon" />
              </div>
              <div className="trend-badge positive">
                <FiArrowUp className="trend-icon" />
                12%
              </div>
            </div>
            <div className="card-content">
              <h3 className="card-title">Completed Habits</h3>
              <div className="card-value">{completedHabits}</div>
              <div className="progress-section">
                <div className="progress-bar">
                  <motion.div 
                    className="progress-fill blue"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                  />
                </div>
                <div className="progress-info">
                  <span className="progress-text">{progressPercentage}% complete</span>
                  <span className="progress-target">50 target</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Current Streak Card */}
          <motion.div
            className="stat-card modern-card"
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
          >
            <div className="card-header">
              <div className="card-icon-wrapper green">
                <FiTrendingUp className="card-icon" />
              </div>
              <div className="trend-badge positive">
                <FiArrowUp className="trend-icon" />
                5%
              </div>
            </div>
            <div className="card-content">
              <h3 className="card-title">Current Streak</h3>
              <div className="card-value">{currentStreak}</div>
              <div className="card-unit">days</div>
              <div className="progress-section">
                <div className="progress-bar">
                  <motion.div 
                    className="progress-fill green"
                    initial={{ width: 0 }}
                    animate={{ width: `${streakProgress}%` }}
                    transition={{ delay: 0.9, duration: 1, ease: "easeOut" }}
                  />
                </div>
                <div className="progress-info">
                  <span className="progress-text">{streakProgress}% of goal</span>
                  <span className="progress-target">30 days</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Favorite Affirmations Card */}
          <motion.div
            className="stat-card modern-card"
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
          >
            <div className="card-header">
              <div className="card-icon-wrapper purple">
                <FiHeart className="card-icon" />
              </div>
              <div className="trend-badge positive">
                <FiArrowUp className="trend-icon" />
                8%
              </div>
            </div>
            <div className="card-content">
              <h3 className="card-title">Favorite Affirmations</h3>
              <div className="card-value">{favoriteCount}</div>
              <div className="comparison-section">
                <div className="comparison-item">
                  <span className="comparison-label">This Month</span>
                  <span className="comparison-value positive">+{Math.round(favoriteCount * 0.3)}</span>
                </div>
                <div className="comparison-item">
                  <span className="comparison-label">Last Month</span>
                  <span className="comparison-value">{Math.round(favoriteCount * 0.7)}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mindfulness Score Card */}
          <motion.div
            className="stat-card modern-card performance"
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 300, delay: 0.3 }}
          >
            <div className="card-header">
              <div className="card-icon-wrapper orange">
                <MdOutlineWaterDrop className="card-icon" />
              </div>
              <div className="score-badge">
                <FiAward className="badge-icon" />
                {consistencyScore}%
              </div>
            </div>
            <div className="card-content">
              <h3 className="card-title">Mindfulness Score</h3>
              <div className="metrics-grid">
                <div className="metric-item">
                  <div className="metric-info">
                    <span className="metric-label">Consistency</span>
                    <span className="metric-value">{consistencyScore}%</span>
                  </div>
                  <div className="metric-bar">
                    <div className="metric-fill" style={{ width: `${consistencyScore}%` }}></div>
                  </div>
                </div>
                <div className="metric-item">
                  <div className="metric-info">
                    <span className="metric-label">Engagement</span>
                    <span className="metric-value">{engagementRate}%</span>
                  </div>
                  <div className="metric-bar">
                    <div className="metric-fill" style={{ width: `${engagementRate}%` }}></div>
                  </div>
                </div>
              </div>
              <div className="performance-message">
                Great progress! Keep building your mindfulness habit.
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Charts Section */}
        <div className="charts-section-main">
          {/* Main Progress Chart */}
          <motion.div 
            className="chart-container modern-card"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <div className="chart-header">
              <div className="chart-title-section">
                <h3 className="chart-title">
                  <MdAnalytics className="chart-title-icon" />
                  Monthly Progress
                </h3>
                <p className="chart-subtitle">Your habit completion trend</p>
              </div>
              <div className="chart-actions">
                <button className="chart-action-btn active">Month</button>
                <button className="chart-action-btn">Quarter</button>
                <button className="chart-action-btn">Year</button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorHabits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f8fafc" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                    background: 'white',
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="habits" 
                  stroke="#3B82F6" 
                  fillOpacity={1}
                  fill="url(#colorHabits)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Side Charts */}
          <div className="side-charts">
            {/* Weekly Trend */}
            <motion.div 
              className="chart-container modern-card"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <div className="side-chart-header">
                <h4 className="side-chart-title">
                  <FiBarChart2 className="chart-icon" />
                  Weekly Trend
                </h4>
                <div className="chart-indicator positive">
                  <FiArrowUp className="indicator-icon" />
                  12%
                </div>
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f8fafc" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                  <YAxis stroke="#64748b" fontSize={10} />
                  <Tooltip />
                  <Bar dataKey="habits" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Mood Distribution */}
            <motion.div 
              className="chart-container modern-card"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <div className="side-chart-header">
                <h4 className="side-chart-title">
                  <MdPsychology className="chart-icon" />
                  Mood Distribution
                </h4>
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie
                    data={moodData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {moodData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom-section">
          {/* Favorite Affirmations */}
          <motion.section 
            className="favorites-container modern-card"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            <div className="section-header">
              <h3 className="section-title">
                <FiStar className="title-icon" />
                Favorite Affirmations
              </h3>
              <div className="section-controls">
                <span className="section-badge">{favoriteCount} items</span>
                <Link to="/affirmations" className="view-all-link">
                  View All <FiChevronRight className="link-icon" />
                </Link>
              </div>
            </div>
            
            <AnimatePresence>
              {favorites.length === 0 ? (
                <motion.div 
                  className="empty-state"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="empty-icon">
                    <MdSelfImprovement />
                  </div>
                  <p className="empty-text">No favorites yet. Add some positivity to your collection!</p>
                  <Link to="/affirmations" className="cta-button primary">
                    <FiStar className="button-icon" />
                    Explore Affirmations
                  </Link>
                </motion.div>
              ) : (
                <motion.div 
                  className="favorites-grid"
                  layout
                >
                  {favorites.slice(0, 4).map((item, index) => (
                    <motion.div
                      key={item.id}
                      className="affirmation-card clean-card"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1 + index * 0.1, duration: 0.4 }}
                      whileHover={{ y: -2 }}
                      layout
                    >
                      <div className="affirmation-content">
                        <div className="affirmation-text">{item.affirmation}</div>
                        <button className="action-btn favorite">
                          <FiHeart />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Quick Actions */}
          <motion.section 
            className="actions-container modern-card"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <div className="section-header">
              <h3 className="section-title">
                <FiSettings className="title-icon" />
                Quick Actions
              </h3>
            </div>
            
            <div className="actions-grid">
              <Link to="/profile" className="action-card clean-action">
                <div className="action-icon">
                  <FiUser />
                </div>
                <div className="action-content">
                  <h4>Edit Profile</h4>
                  <p>Manage your account settings</p>
                </div>
                <FiChevronRight className="action-arrow" />
              </Link>

              <Link to="/habits" className="action-card clean-action">
                <div className="action-icon">
                  <FiTarget />
                </div>
                <div className="action-content">
                  <h4>Track Habits</h4>
                  <p>Monitor your daily routines</p>
                </div>
                <FiChevronRight className="action-arrow" />
              </Link>

              <Link to="/affirmations" className="action-card clean-action">
                <div className="action-icon">
                  <FiEye />
                </div>
                <div className="action-content">
                  <h4>Affirmations</h4>
                  <p>Discover positive quotes</p>
                </div>
                <FiChevronRight className="action-arrow" />
              </Link>

              <div className="action-card clean-action logout">
                <div className="action-icon">
                  <FiLogOut />
                </div>
                <div className="action-content">
                  <h4>Sign Out</h4>
                  <p>Secure logout</p>
                </div>
                <SignOutBtn />
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </motion.div>
  );
}