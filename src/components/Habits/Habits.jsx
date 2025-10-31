import { useState, useEffect } from "react";
import { auth, db } from "../../services/firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiTarget,
  FiTrendingUp,
  FiCalendar,
  FiCheckCircle,
  FiPlus,
  FiAward,
  FiActivity,
  FiClock,
  FiChevronRight
} from "react-icons/fi";
import { MdSelfImprovement, MdSpa, MdWaterDrop } from "react-icons/md";
import "./Habits.css";

export default function Habits() {
  const [habit, setHabit] = useState("");
  const [userHabits, setUserHabits] = useState([]);
  const [streaks, setStreaks] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // ✅ Fetch habits from Firestore
  const fetchHabits = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      const habitsRef = collection(db, "users", user.uid, "habits");
      const q = query(habitsRef, orderBy("date", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setUserHabits(data);
      calculateStreaks(data);
    } catch (error) {
      console.error("Error fetching habits:", error);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  // ✅ Add a new habit
  const addHabit = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Please log in!");
      return;
    }
    if (!habit) {
      alert("Please choose a habit!");
      return;
    }

    setIsLoading(true);
    try {
      const habitRef = collection(db, "users", user.uid, "habits");
      await addDoc(habitRef, {
        habitName: habit,
        completed: true,
        date: serverTimestamp(),
      });
      setHabit("");
      await fetchHabits();
    } catch (error) {
      console.error("Error logging habit:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Calculate streaks (based on consecutive days)
  const calculateStreaks = (habits) => {
    if (!habits.length) {
      setStreaks(0);
      return;
    }

    const sorted = habits
      .filter((h) => h.date?.seconds)
      .sort((a, b) => b.date.seconds - a.date.seconds);

    let streak = 1;
    let prevDate = new Date(sorted[0].date.seconds * 1000);

    for (let i = 1; i < sorted.length; i++) {
      const currDate = new Date(sorted[i].date.seconds * 1000);
      const diffDays = Math.floor(
        (prevDate - currDate) / (1000 * 60 * 60 * 24)
      );
      if (diffDays === 1) {
        streak++;
        prevDate = currDate;
      } else break;
    }

    setStreaks(streak);
  };

  // ✅ Helper: habit icon
  const getHabitIcon = (habitName) => {
    switch (habitName) {
      case "Meditation": return <MdSpa />;
      case "Gratitude": return <FiAward />;
      case "Breathing Exercise": return <MdWaterDrop />;
      default: return <FiTarget />;
    }
  };

  // ✅ Helper: habit color
  const getHabitColor = (habitName) => {
    switch (habitName) {
      case "Meditation": return "#8b5cf6";
      case "Gratitude": return "#f59e0b";
      case "Breathing Exercise": return "#10b981";
      default: return "#3b82f6";
    }
  };

  // ✅ Filter today's habits
  const todayHabits = userHabits.filter((habit) => {
    if (!habit.date?.seconds) return false;
    const habitDate = new Date(habit.date.seconds * 1000);
    return habitDate.toDateString() === new Date().toDateString();
  });

  const totalHabits = userHabits.length;
  const completionRate = totalHabits > 0 ? Math.round((todayHabits.length / 3) * 100) : 0;

  return (
    <motion.div
      className="habits-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Elements */}
      <div className="background-elements">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-grid"></div>
      </div>

      <div className="habits-content">
        {/* Header Section */}
        <motion.header 
          className="habits-header"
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
                <FiTarget className="greeting-icon" />
                <span>Daily Habits</span>
              </motion.div>
              <motion.h1 
                className="welcome-title"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Mindfulness <span className="highlight">Habit Tracker</span>
              </motion.h1>
              <motion.p 
                className="welcome-subtitle"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Build consistent mindfulness practices and track your progress
              </motion.p>
            </div>

            <motion.div 
              className="header-widgets"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              <div className="streak-widget">
                <FiTrendingUp className="widget-icon" />
                <div className="widget-content">
                  <div className="widget-value">{streaks}</div>
                  <div className="widget-label">Day Streak</div>
                </div>
              </div>
              <div className="habits-widget">
                <FiCheckCircle className="widget-icon" />
                <div className="widget-content">
                  <div className="widget-value">{todayHabits.length}</div>
                  <div className="widget-label">Today</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.header>

        {/* Stats Section */}
        <motion.section 
          className="stats-section"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="stats-grid">
            <motion.div
              className="stat-card modern-card"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="card-header">
                <div className="card-icon-wrapper blue">
                  <FiActivity className="card-icon" />
                </div>
                <div className="trend-badge positive">
                  <FiTrendingUp className="trend-icon" />
                  {completionRate}%
                </div>
              </div>
              <div className="card-content">
                <h3 className="card-title">Completion Rate</h3>
                <div className="card-value">{completionRate}%</div>
                <div className="progress-section">
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill blue"
                      initial={{ width: 0 }}
                      animate={{ width: `${completionRate}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                  <div className="progress-info">
                    <span className="progress-text">{todayHabits.length} of 3 habits</span>
                    <span className="progress-target">Daily Goal</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="stat-card modern-card"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
            >
              <div className="card-header">
                <div className="card-icon-wrapper green">
                  <FiAward className="card-icon" />
                </div>
                <div className="trend-badge positive">
                  {streaks > 0 ? "Active" : "Start"}
                </div>
              </div>
              <div className="card-content">
                <h3 className="card-title">Current Streak</h3>
                <div className="card-value">{streaks}</div>
                <div className="card-unit">days</div>
                <div className="streak-message">
                  {streaks === 0
                    ? "Start your mindfulness journey today!"
                    : streaks === 1
                    ? "Great start! Keep it going tomorrow."
                    : `Amazing! You're on a ${streaks}-day streak!`}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Add Habit Section */}
        <motion.section 
          className="habit-log-section"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <div className="habit-log-container modern-card">
            <div className="section-header">
              <h3 className="section-title">
                <FiPlus className="title-icon" />
                Log New Habit
              </h3>
              <div className="section-badge">
                {todayHabits.length}/3 Completed
              </div>
            </div>

            <div className="habit-form">
              <div className="custom-select">
                <select
                  value={habit}
                  onChange={(e) => setHabit(e.target.value)}
                  className="habit-select"
                >
                  <option value="">Select a mindfulness habit</option>
                  <option value="Meditation">Meditation</option>
                  <option value="Gratitude">Gratitude Journal</option>
                  <option value="Breathing Exercise">Breathing Exercise</option>
                </select>
                <FiChevronRight className="select-arrow" />
              </div>

              <motion.button
                onClick={addHabit}
                disabled={isLoading || !habit}
                className={`cta-button primary log-button ${isLoading ? "loading" : ""}`}
                whileHover={{ scale: isLoading ? 1 : 1.03 }}
                whileTap={{ scale: isLoading ? 1 : 0.97 }}
              >
                {isLoading ? (
                  <>
                    <div className="spinner"></div> 
                    <span className="button-text">Logging...</span>
                  </>
                ) : (
                  <>
                    <FiCheckCircle className="button-icon" /> 
                    <span className="button-text">Log Habit</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.section>

        {/* Recent Habits */}
        <motion.section 
          className="recent-habits-section"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="recent-habits-container modern-card">
            <div className="section-header">
              <h3 className="section-title">
                <FiClock className="title-icon" />
                Recent Habits
              </h3>
              <div className="section-controls">
                <span className="section-badge">{userHabits.length} total</span>
              </div>
            </div>

            <AnimatePresence>
              {userHabits.length > 0 ? (
                <motion.div className="habits-list" layout>
                  {userHabits.slice(0, 5).map((item, index) => (
                    <motion.div
                      key={item.id}
                      className="habit-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ x: 5 }}
                      layout
                    >
                      <div
                        className="habit-icon"
                        style={{
                          backgroundColor: `${getHabitColor(item.habitName)}20`,
                          color: getHabitColor(item.habitName),
                        }}
                      >
                        {getHabitIcon(item.habitName)}
                      </div>
                      <div className="habit-content">
                        <h4 className="habit-name">{item.habitName}</h4>
                        <div className="habit-meta">
                          <div className="meta-item">
                            <FiCalendar className="meta-icon" />
                            <span>
                              {item.date?.seconds
                                ? new Date(item.date.seconds * 1000).toLocaleDateString()
                                : "Pending..."}
                            </span>
                          </div>
                          <div className="meta-item">
                            <FiClock className="meta-icon" />
                            <span>
                              {item.date?.seconds
                                ? new Date(item.date.seconds * 1000).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })
                                : "--:--"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="habit-status completed">
                        <FiCheckCircle />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  className="empty-state"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="empty-icon">
                    <MdSelfImprovement />
                  </div>
                  <h3 className="empty-title">No habits logged yet</h3>
                  <p className="empty-text">
                    Start building your mindfulness routine by logging your first habit today!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}