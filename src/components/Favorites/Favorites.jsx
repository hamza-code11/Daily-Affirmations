import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { auth, db } from "../../services/firebase";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot
} from "firebase/firestore";
import { 
  FiHeart, 
  FiCalendar, 
  FiFilter, 
  FiClock,
  FiStar,
  FiShare2
} from "react-icons/fi";
import { 
  MdFavorite, 
  MdOutlineFavoriteBorder,
  MdOutlineEmojiEmotions
} from "react-icons/md";
import "./Favorites.css";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [filter, setFilter] = useState("day");
  const [loading, setLoading] = useState(true);

  // Fetch user favorites from Firestore
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    setLoading(true);
    const q = query(
      collection(db, "favorites"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setFavorites(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Function to filter favorites by date range
  const filterFavorites = () => {
    const now = new Date();

    return favorites.filter((item) => {
      if (!item.createdAt) return false;
      const date = item.createdAt.toDate();

      if (filter === "day") {
        return date.toDateString() === now.toDateString();
      }

      if (filter === "week") {
        const diff = (now - date) / (1000 * 60 * 60 * 24);
        return diff < 7;
      }

      if (filter === "month") {
        return (
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
        );
      }

      return true;
    });
  };

  // Apply the filtering
  const filtered = filterFavorites();

  const handleShareAffirmation = async (affirmation) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Favorite Affirmation',
          text: affirmation,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  const getFilterLabel = () => {
    switch (filter) {
      case "day": return "Today";
      case "week": return "This Week";
      case "month": return "This Month";
      default: return "All Time";
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate();
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <motion.div
      className="favorites-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header Section */}
      <div className="favorites-header">
        <motion.h1 
          className="page-title"
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          My Favorite Affirmations
        </motion.h1>
        <p className="page-subtitle">Your collection of positive thoughts and inspirations</p>
      </div>

      <div className="favorites-content">
        {/* Stats and Filter Card */}
        <motion.div 
          className="stats-filter-card modern-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stats-section">
            <div className="stat-item">
              <div className="stat-icon total">
                <MdOutlineEmojiEmotions />
              </div>
              <div className="stat-content">
                <div className="stat-value">{favorites.length}</div>
                <div className="stat-label">Total Favorites</div>
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-icon filtered">
                <FiStar />
              </div>
              <div className="stat-content">
                <div className="stat-value">{filtered.length}</div>
                <div className="stat-label">{getFilterLabel()}</div>
              </div>
            </div>
          </div>

          <div className="filter-section">
            <label className="filter-label">
              <FiFilter className="filter-icon" />
              Filter by Time
            </label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="day">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="all">All Time</option>
            </select>
          </div>
        </motion.div>

        {/* Favorites List */}
        <motion.div 
          className="favorites-list-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Loading your favorites...</p>
            </div>
          ) : filtered.length > 0 ? (
            <div className="favorites-grid">
              <AnimatePresence>
                {filtered.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="favorite-card modern-card"
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.9 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  >
                    <div className="favorite-header">
                      <div className="favorite-icon">
                        <MdFavorite />
                      </div>
                      <div className="favorite-actions">
                        {navigator.share && (
                          <motion.button
                            className="action-btn share"
                            onClick={() => handleShareAffirmation(item.affirmation)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title="Share affirmation"
                          >
                            <FiShare2 />
                          </motion.button>
                        )}
                      </div>
                    </div>

                    <div className="favorite-content">
                      <p className="affirmation-text">"{item.affirmation}"</p>
                    </div>

                    <div className="favorite-footer">
                      <div className="favorite-date">
                        <FiClock className="date-icon" />
                        {formatDate(item.createdAt)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div 
              className="empty-state"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="empty-icon">
                <MdOutlineFavoriteBorder />
              </div>
              <h3 className="empty-title">No favorites yet</h3>
              <p className="empty-text">
                {filter === "all" 
                  ? "Start collecting your favorite affirmations to see them here!"
                  : `No favorites found for ${getFilterLabel().toLowerCase()}. Try a different time filter.`
                }
              </p>
              <div className="empty-actions">
                <motion.button
                  className="cta-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/affirmations'}
                >
                  <FiHeart className="button-icon" />
                  Explore Affirmations
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}