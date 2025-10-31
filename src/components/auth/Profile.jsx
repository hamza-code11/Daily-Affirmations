import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { auth } from '../../services/firebase';
import { updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth';
import { 
  FiLock, 
  FiKey, 
  FiEye, 
  FiEyeOff, 
  FiCheck, 
  FiAlertCircle,
  FiMail,
  FiShield
} from 'react-icons/fi';
import { MdPassword, MdSecurity } from 'react-icons/md';
import "../../App.css";

export default function PasswordUpdatePage() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Fetching current user's email
  const userEmail = auth.currentUser?.email;

  // Password strength checker
  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, label: '', color: '' };
    
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;

    const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    const strengthColors = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981', '#059669'];
    
    return {
      strength: strength,
      label: strengthLabels[strength],
      color: strengthColors[strength],
      percentage: (strength / 5) * 100
    };
  };

  const passwordStrength = getPasswordStrength(newPassword);

  // Handle password update
  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password should be at least 6 characters long');
      return;
    }

    try {
      setLoading(true);
      const user = auth.currentUser;
      if (user) {
        // Reauthenticate the user with the old password
        const credential = EmailAuthProvider.credential(user.email, oldPassword);
        await reauthenticateWithCredential(user, credential);

        // If reauthentication is successful, update the password
        await updatePassword(user, newPassword);
        setSuccess('Password updated successfully!');
        
        // Reset form
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      switch (err.code) {
        case 'auth/wrong-password':
          setError('Current password is incorrect');
          break;
        case 'auth/weak-password':
          setError('New password is too weak. Please choose a stronger password.');
          break;
        case 'auth/requires-recent-login':
          setError('For security reasons, please log in again before changing your password.');
          break;
        default:
          setError('Failed to update password. Please try again.');
      }
      console.error('Error updating password:', err);
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = (field) => {
    switch (field) {
      case 'old':
        setShowOldPassword(!showOldPassword);
        break;
      case 'new':
        setShowNewPassword(!showNewPassword);
        break;
      case 'confirm':
        setShowConfirmPassword(!showConfirmPassword);
        break;
      default:
        break;
    }
  };

  return (
    <motion.div
      className="password-update-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header Section */}
      <div className="password-header">
        <motion.h1 
          className="page-title"
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Update Password
        </motion.h1>
        <p className="page-subtitle">Secure your account with a new password</p>
      </div>

      <div className="password-content">
        {/* User Info Card */}
        <motion.div 
          className="user-info-card modern-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="user-info-header">
            <FiMail className="info-icon" />
            <div className="user-details">
              <h3 className="info-title">Account Email</h3>
              <p className="user-email">{userEmail}</p>
            </div>
          </div>
        </motion.div>

        {/* Password Update Form */}
        <motion.div 
          className="password-form-card modern-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="form-header">
            <MdSecurity className="form-icon" />
            <h3 className="form-title">Change Password</h3>
          </div>

          <form onSubmit={handlePasswordUpdate} className="password-form">
            {/* Current Password */}
            <div className="input-group">
              <label className="input-label">
                <FiKey className="label-icon" />
                Current Password
              </label>
              <div className="password-input-wrapper">
                <input
                  type={showOldPassword ? "text" : "password"}
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Enter your current password"
                  className="text-input password-input"
                  disabled={loading}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => togglePasswordVisibility('old')}
                  disabled={loading}
                >
                  {showOldPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div className="input-group">
              <label className="input-label">
                <FiLock className="label-icon" />
                New Password
              </label>
              <div className="password-input-wrapper">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter your new password"
                  className="text-input password-input"
                  disabled={loading}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => togglePasswordVisibility('new')}
                  disabled={loading}
                >
                  {showNewPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              
              {/* Password Strength Meter */}
              {newPassword && (
                <motion.div 
                  className="password-strength"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <div className="strength-bar">
                    <div 
                      className="strength-fill"
                      style={{ 
                        width: `${passwordStrength.percentage}%`,
                        backgroundColor: passwordStrength.color
                      }}
                    />
                  </div>
                  <div className="strength-info">
                    <span className="strength-label">Strength: </span>
                    <span 
                      className="strength-value"
                      style={{ color: passwordStrength.color }}
                    >
                      {passwordStrength.label}
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Confirm New Password */}
            <div className="input-group">
              <label className="input-label">
                <FiLock className="label-icon" />
                Confirm New Password
              </label>
              <div className="password-input-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your new password"
                  className="text-input password-input"
                  disabled={loading}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => togglePasswordVisibility('confirm')}
                  disabled={loading}
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              
              {/* Password Match Indicator */}
              {confirmPassword && (
                <motion.div 
                  className="password-match"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {newPassword === confirmPassword ? (
                    <div className="match-success">
                      <FiCheck className="match-icon" />
                      Passwords match
                    </div>
                  ) : (
                    <div className="match-error">
                      <FiAlertCircle className="match-icon" />
                      Passwords do not match
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Messages */}
            <AnimatePresence>
              {error && (
                <motion.div
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <FiAlertCircle className="error-icon" />
                  {error}
                </motion.div>
              )}
              
              {success && (
                <motion.div
                  className="success-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <FiCheck className="success-icon" />
                  {success}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              className={`submit-button ${loading ? 'loading' : ''}`}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              {loading ? (
                <>
                  <div className="button-spinner"></div>
                  Updating Password...
                </>
              ) : (
                <>
                  <MdPassword className="button-icon" />
                  Update Password
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Security Tips */}
        <motion.div 
          className="security-tips-card modern-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="tips-title">
            <FiShield className="tips-icon" />
            Password Security Tips
          </h3>
          <ul className="tips-list">
            <li>Use at least 8 characters</li>
            <li>Include uppercase and lowercase letters</li>
            <li>Add numbers and special characters</li>
            <li>Avoid using personal information</li>
            <li>Don't reuse old passwords</li>
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
}