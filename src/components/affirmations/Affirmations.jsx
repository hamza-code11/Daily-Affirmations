// src/components/affirmations/Affirmations.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { auth } from "../../services/firebase";
import { 
  FiHeart, FiCheck, FiZap, FiCopy, FiRefreshCw
} from "react-icons/fi";
import { 
  MdPsychology, MdEmojiEmotions, MdAutoAwesome, MdFormatQuote
} from "react-icons/md";
import "./Affirmations.css";

// Dummy affirmations per mood
const dummyAffirmations = {
  happy: [
    "I radiate happiness and positivity.",
    "Every day is a new opportunity for joy.",
    "I am grateful for the bright moments in my life.",
    "Happiness flows through me effortlessly.",
    "I choose joy in every situation.",
    "My smile brings light to others.",
    "I am content and at peace with life.",
    "Positive energy surrounds me everywhere.",
    "I celebrate the good in my life.",
    "I embrace laughter and fun today.",
    "I attract happiness in all I do.",
    "I am thankful for simple pleasures.",
    "I spread joy with kindness.",
    "My heart is light and free.",
    "I focus on what makes me happy.",
    "I enjoy every moment of this day.",
    "Gratitude fills my heart.",
    "I am worthy of all the happiness I feel.",
    "I smile and the world smiles with me.",
    "Joy is my natural state."
  ],
  sad: [
    "I allow myself to feel and release sadness.",
    "This too shall pass.",
    "I am stronger than my challenges.",
    "I honor my emotions without judgment.",
    "I am patient with myself.",
    "Healing is happening within me.",
    "I am not alone in my feelings.",
    "Each breath brings me peace.",
    "I am gentle with my heart.",
    "I embrace the lessons of this sadness.",
    "I trust that brighter days are coming.",
    "My heart is resilient and strong.",
    "I am worthy of love and support.",
    "I forgive myself for feeling down.",
    "I am open to comfort and solace.",
    "I release negativity and embrace calm.",
    "I allow happiness to return naturally.",
    "I am growing through this experience.",
    "I nurture my mind, body, and soul.",
    "I am hopeful for tomorrow."
  ],
  stressed: [
    "I release tension from my mind and body.",
    "Peace surrounds me in this moment.",
    "I handle challenges with calm and ease.",
    "I am in control of my reactions.",
    "I breathe deeply and relax.",
    "I focus on what I can control.",
    "Stress is temporary and passes.",
    "I choose serenity over worry.",
    "I am calm and centered.",
    "I prioritize my well-being.",
    "My mind is clear and focused.",
    "I am capable of handling this.",
    "I am patient with myself and others.",
    "I trust the process of life.",
    "I release all that does not serve me.",
    "I am balanced and grounded.",
    "I handle situations with wisdom.",
    "I welcome calm and clarity.",
    "I nurture myself through relaxation.",
    "I am at peace within."
  ],
  anxious: [
    "I am safe and protected.",
    "I release fear and embrace calm.",
    "I trust myself to handle whatever comes.",
    "I breathe deeply and center myself.",
    "I focus on the present moment.",
    "Anxiety is temporary and passes.",
    "I am strong and resilient.",
    "Peace fills my mind and heart.",
    "I release worry and embrace trust.",
    "I am capable of overcoming challenges.",
    "I am patient with myself.",
    "I am grounded in this moment.",
    "I choose thoughts that serve me.",
    "I am calm, centered, and at peace.",
    "I allow myself to relax fully.",
    "I am confident in my abilities.",
    "I trust in the flow of life.",
    "I focus on what I can change.",
    "I am safe in this moment.",
    "I embrace serenity."
  ],
  motivated: [
    "I have the power to achieve my goals.",
    "I am focused and determined.",
    "Success flows to me effortlessly.",
    "I am committed to my growth.",
    "I take action towards my dreams.",
    "I am resilient and unstoppable.",
    "I embrace challenges with courage.",
    "I am confident in my abilities.",
    "Every day I move closer to success.",
    "I am productive and efficient.",
    "I trust my journey and efforts.",
    "I have the energy to accomplish tasks.",
    "I am disciplined and persistent.",
    "I believe in my potential.",
    "I take initiative fearlessly.",
    "I am proud of my progress.",
    "I attract opportunities for growth.",
    "I stay positive and proactive.",
    "I am motivated to succeed today.",
    "I embrace action over hesitation."
  ],
  grateful: [
    "I am thankful for the blessings in my life.",
    "Gratitude fills my heart and mind.",
    "I appreciate the love around me.",
    "Every day I notice something to be grateful for.",
    "I am thankful for my health and strength.",
    "I am grateful for the people in my life.",
    "I appreciate every small joy today.",
    "I recognize the abundance around me.",
    "I am thankful for the lessons life gives me.",
    "I express gratitude freely and often.",
    "I am thankful for opportunities to grow.",
    "Gratitude brings peace to my heart.",
    "I celebrate the good in my life.",
    "I cherish every positive moment.",
    "I am grateful for my resilience.",
    "Thankfulness flows through me naturally.",
    "I focus on blessings, not lack.",
    "I am thankful for my home and safety.",
    "I appreciate my talents and skills.",
    "I find joy in gratitude every day."
  ],
  calm: [
    "I am relaxed and at peace.",
    "Calmness flows through me.",
    "I release all tension from my body.",
    "I breathe deeply and feel serene.",
    "Peace surrounds me wherever I go.",
    "I am in control of my mind and emotions.",
    "I embrace stillness and clarity.",
    "I handle situations with ease.",
    "I let go of all worries.",
    "My mind is quiet and calm.",
    "I radiate peace and harmony.",
    "I choose calm over chaos.",
    "I am centered and grounded.",
    "I trust in the natural flow of life.",
    "I am present in this peaceful moment.",
    "I nurture calmness in every thought.",
    "I embrace tranquility and stillness.",
    "I am patient and composed.",
    "I create a serene environment around me.",
    "I feel light, peaceful, and content."
  ],
  confident: [
    "I believe in myself completely.",
    "I trust my instincts and decisions.",
    "I am capable of achieving anything I desire.",
    "I am strong, confident, and fearless.",
    "I handle challenges with grace.",
    "I am proud of who I am.",
    "I radiate confidence and positivity.",
    "I trust in my abilities fully.",
    "I face difficulties with courage.",
    "I am worthy of respect and love.",
    "I embrace my uniqueness with pride.",
    "I am assertive and clear in communication.",
    "I achieve my goals with determination.",
    "I exude self-assurance in every action.",
    "I am resilient and unstoppable.",
    "I trust my path and purpose.",
    "I am confident in social and professional situations.",
    "I shine in every opportunity.",
    "I am bold and take initiative.",
    "I believe in my endless potential."
  ]
};

export default function Affirmations() {
  const [mood, setMood] = useState("");
  const [affirmation, setAffirmation] = useState("");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const moodOptions = [
    { value: "happy", label: "Happy 😊", icon: "😊" },
    { value: "sad", label: "Sad 😔", icon: "😔" },
    { value: "stressed", label: "Stressed 😥", icon: "😥" },
    { value: "anxious", label: "Anxious 😰", icon: "😰" },
    { value: "motivated", label: "Motivated 💪", icon: "💪" },
    { value: "grateful", label: "Grateful 🙏", icon: "🙏" },
    { value: "calm", label: "Calm 😌", icon: "😌" },
    { value: "confident", label: "Confident 😎", icon: "😎" }
  ];
const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
  if (!mood) {
    setError("Please select your current mood");
    return;
  }

  setError("");
  setSaved(false);
  setCopied(false);
  setAffirmation(""); // pehle blank kare
  setLoading(true);   // spinner start

  // simulate AI processing delay
  setTimeout(() => {
    const list = dummyAffirmations[mood];
    const randomIndex = Math.floor(Math.random() * list.length);
    setAffirmation(list[randomIndex]);
    setLoading(false); // spinner stop
  }, 1200); // 1.2 second delay
};


  const handleSave = () => {
    if (!affirmation) {
      setError("No affirmation to save!");
      return;
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleNewAffirmation = () => {
    setAffirmation("");
    setSaved(false);
    setCopied(false);
    setError("");
  };

  const handleCopyAffirmation = async () => {
    try {
      await navigator.clipboard.writeText(affirmation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setError("Failed to copy affirmation");
    }
  };

  const getCardGradient = (mood) => {
    const gradients = {
      happy: "linear-gradient(135deg, #fffbeb, #fef3c7, #fde68a)",
      sad: "linear-gradient(135deg, #e0f2fe, #bae6fd, #7dd3fc)",
      stressed: "linear-gradient(135deg, #fef7ff, #f3e8ff, #e9d5ff)",
      anxious: "linear-gradient(135deg, #fff7ed, #ffedd5, #fed7aa)",
      motivated: "linear-gradient(135deg, #f0fdf4, #dcfce7, #bbf7d0)",
      grateful: "linear-gradient(135deg, #faf5ff, #f3e8ff, #e9d5ff)",
      calm: "linear-gradient(135deg, #f0f9ff, #e0f2fe, #bae6fd)",
      confident: "linear-gradient(135deg, #fefce8, #fef9c3, #fef08a)"
    };
    return gradients[mood] || "linear-gradient(135deg, #f0f9ff, #e0f2fe, #bae6fd)";
  };

  return (
    <motion.div className="affirmations-container" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      {/* Header */}
      <div className="affirmations-header">
        <motion.h1 className="page-title" initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          Daily Affirmations
        </motion.h1>
        <p className="page-subtitle">Generate personalized positive affirmations based on your current mood</p>
      </div>

      <div className="affirmations-content">
        {/* Mood Selection */}
        <motion.div className="mood-selection-card modern-card" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="card-header">
            <MdPsychology className="card-icon" />
            <h3 className="card-title">How are you feeling today?</h3>
          </div>

          <div className="mood-selection">
            <select value={mood} onChange={(e) => { setMood(e.target.value); setError(""); }} className="mood-select">
              <option value="">Choose your current mood...</option>
              {moodOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>

            <motion.button
  onClick={handleGenerate}
  disabled={loading || !mood}
  className={`generate-button ${loading ? 'loading' : ''}`}
  whileHover={{ scale: loading ? 1 : 1.02 }}
  whileTap={{ scale: loading ? 1 : 0.98 }}
>
{loading ? (
  <>
    <FiRefreshCw className="button-icon spinning" />
    Generating...
  </>
) : (
  <>
    <MdAutoAwesome className="button-icon" />
    Generate Affirmation
  </>
)}

</motion.button>

          </div>
        </motion.div>

        {/* Affirmation Display */}
        <AnimatePresence>
          {affirmation && (
            <motion.div className="affirmation-display-card" style={{ background: getCardGradient(mood) }} initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -30, scale: 0.9 }} transition={{ duration: 0.6, type: "spring" }}>
              <div className="corner-decoration top-left">✦</div>
              <div className="corner-decoration top-right">✦</div>
              <div className="corner-decoration bottom-left">✦</div>
              <div className="corner-decoration bottom-right">✦</div>

              <div className="affirmation-content-wrapper">
                <div className="quote-icon"><MdFormatQuote /></div>
                <motion.div className="affirmation-text-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                  <p className="affirmation-text-main">{affirmation}</p>
                </motion.div>

                <motion.div className="mood-badge" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: "spring" }}>
                  {moodOptions.find(opt => opt.value === mood)?.icon} {mood.charAt(0).toUpperCase() + mood.slice(1)}
                </motion.div>

                <motion.div className="affirmation-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                  <div className="action-buttons-left">
                    <motion.button onClick={handleNewAffirmation} className="action-btn new-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <FiZap className="btn-icon" /> New
                    </motion.button>

                    <motion.button onClick={handleCopyAffirmation} className="action-btn copy-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      {copied ? <FiCheck className="btn-icon" /> : <FiCopy className="btn-icon" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </motion.button>
                  </div>

                  <motion.button onClick={handleSave} disabled={saved} className={`action-btn save-btn ${saved ? 'saved' : ''}`} whileHover={{ scale: saved ? 1 : 1.05 }} whileTap={{ scale: saved ? 1 : 0.95 }}>
                    {saved ? <FiCheck className="btn-icon" /> : <FiHeart className="btn-icon" />}
                    {saved ? 'Saved!' : 'Save'}
                  </motion.button>
                </motion.div>
              </div>

              <div className="floating-particle particle-1">✨</div>
              <div className="floating-particle particle-2">🌟</div>
              <div className="floating-particle particle-3">💫</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tips */}
        <motion.div className="tips-card modern-card" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.5 }}>
          <div className="tips-header">
            <MdEmojiEmotions className="tips-icon" />
            <h3 className="tips-title">Mindfulness Tips</h3>
          </div>
          <ul className="tips-list">
            <li>Take a deep breath before reading your affirmation</li>
            <li>Visualize the positive energy it brings</li>
            <li>Save your favorite affirmations for later</li>
            <li>Practice daily for best results</li>
          </ul>
        </motion.div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div className="error-message" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <FiZap className="error-icon" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
