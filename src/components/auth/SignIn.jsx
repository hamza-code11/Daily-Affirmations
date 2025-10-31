import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../services/firebase";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiMail, 
  FiLock, 
  FiLogIn, 
  FiUserPlus, 
  FiEye, 
  FiEyeOff,
  FiArrowLeft,
  FiCheckCircle,
  FiHome
} from "react-icons/fi";
import { MdPsychology, MdSelfImprovement, MdSpa } from "react-icons/md";
import "./auth.css";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(null);

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, pw);
      nav("/");
    } catch (error) {
      setErr("Invalid credentials. " + (error.message || ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="auth-container"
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

      <div className="auth-content">
        {/* Back Button - Mobile Only */}
        <motion.div
          className="back-button mobile-only"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
        </motion.div>

        <div className="auth-layout">
          {/* Left Side - Illustration & Brand */}
          <motion.div
            className="auth-brand-section"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {/* Back Button - Desktop */}
            <motion.div
              className="back-button desktop-only"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
            </motion.div>

            <div className="brand-content">
              <motion.div
                className="brand-logo"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6, type: "spring" }}
              >
                <MdSpa className="logo-icon" />
                <span className="logo-text">Mindful</span>
              </motion.div>

              <motion.h1
                className="brand-title"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                Welcome Back to Your <span className="highlight">Mindfulness</span> Journey
              </motion.h1>

              <motion.p
                className="brand-subtitle"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                Continue tracking your habits, discovering affirmations, and building a consistent mindfulness practice that transforms your daily life.
              </motion.p>

              <motion.div
                className="features-list"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <div className="feature-item">
                  <div className="feature-icon-wrapper">
                    <FiCheckCircle className="feature-icon" />
                  </div>
                  <div className="feature-content">
                    <h4>Daily Habit Tracking</h4>
                    <p>Monitor your meditation, gratitude, and breathing exercises</p>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="feature-icon-wrapper">
                    <MdPsychology className="feature-icon" />
                  </div>
                  <div className="feature-content">
                    <h4>Positive Affirmations</h4>
                    <p>Discover and save inspiring quotes for daily motivation</p>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="feature-icon-wrapper">
                    <MdSelfImprovement className="feature-icon" />
                  </div>
                  <div className="feature-content">
                    <h4>Progress Analytics</h4>
                    <p>Track your streaks and mindfulness journey with beautiful charts</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            className="auth-form-section"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="form-container">
              <motion.div
                className="form-header"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                {/* Simple Welcome Icon without background */}
                <div className="form-icon-simple">
                  <FiLogIn />
                </div>
                <h1 className="form-title">Welcome Back</h1>
                <p className="form-subtitle">Sign in to continue your journey</p>
              </motion.div>

              <motion.form
                onSubmit={onSubmit}
                className="auth-form"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <div className="input-group">
                  <label htmlFor="email" className="input-label">
                    <FiMail className="input-icon" />
                    Email Address
                  </label>
                  <input
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    type="email"
                    className="input-field"
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="password" className="input-label">
                    <FiLock className="input-icon" />
                    Password
                  </label>
                  <div className="password-input-wrapper">
                    <input
                      id="password"
                      value={pw}
                      onChange={(e) => setPw(e.target.value)}
                      placeholder="Enter your password"
                      type={showPassword ? "text" : "password"}
                      className="input-field password-field"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {err && (
                    <motion.div
                      className="error-message"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="error-content">
                        {err}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  disabled={loading}
                  type="submit"
                  className={`auth-button primary ${loading ? "loading" : ""}`}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                >
                  {loading ? (
                    <>
                      <div className="spinner"></div>
                      Signing In...
                    </>
                  ) : (
                    <>
                      <FiLogIn className="button-icon" />
                      Sign In to Mindful
                    </>
                  )}
                </motion.button>

                <div className="form-divider">
                  <span>New to Mindful?</span>
                </div>

                <Link to="/signup" className="auth-link-button secondary">
                  <FiUserPlus className="button-icon" />
                  Create New Account
                </Link>
              </motion.form>

              <motion.div
                className="form-footer"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                <p className="footer-text">
                  By signing in, you agree to our{" "}
                  <a href="#" className="footer-link">Terms of Service</a> and{" "}
                  <a href="#" className="footer-link">Privacy Policy</a>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}