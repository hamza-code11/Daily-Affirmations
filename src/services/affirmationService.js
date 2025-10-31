// src/services/affirmationService.js
import { collection, getDocs, doc, setDoc, deleteDoc } from "firebase/firestore";
import { db, auth } from "./firebase";
import { serverTimestamp, addDoc } from "firebase/firestore";

// -------------------------------
// Dummy Affirmations per Mood
// -------------------------------
const dummyAffirmations = {
  happy: [
    "I radiate happiness and positivity.",
    "My smile spreads joy to those around me.",
    "Today is filled with laughter and love.",
    "I choose to be happy no matter what.",
    "I attract joyful experiences.",
    "Every moment is an opportunity for joy.",
    "Happiness flows effortlessly through me.",
    "I celebrate the little things today.",
    "I am grateful for all the good in my life.",
    "My heart is light and cheerful.",
    "I bring happiness to others.",
    "Positive energy surrounds me always.",
    "I am a magnet for joyful moments.",
    "Laughter comes naturally to me.",
    "I feel happy and content.",
    "Every day is a happy day for me.",
    "I embrace positivity in every situation.",
    "My mind is filled with happy thoughts.",
    "I spread love and joy wherever I go.",
    "I choose to focus on the bright side."
  ],
  sad: [
    "It is okay to feel sad sometimes.",
    "I acknowledge my feelings and let them flow.",
    "I am gentle with myself in hard times.",
    "Sadness is temporary and will pass.",
    "I give myself permission to rest.",
    "I honor my emotions with love.",
    "I am allowed to take it slow.",
    "I release sadness with every breath.",
    "I trust in brighter days ahead.",
    "I am strong even when I feel weak.",
    "My heart heals a little every day.",
    "I find peace within myself.",
    "It’s okay to ask for support.",
    "I let go of what I cannot control.",
    "I am compassionate towards myself.",
    "My feelings are valid.",
    "I am more than my emotions.",
    "I focus on small moments of comfort.",
    "I am patient with myself.",
    "Every day is a step towards healing."
  ],
  stressed: [
    "I release all tension from my mind and body.",
    "I am calm and centered in every situation.",
    "Stress flows out of me easily.",
    "I handle challenges with ease.",
    "My mind is peaceful and clear.",
    "I take deep breaths and relax.",
    "I am in control of my emotions.",
    "I choose calm over worry.",
    "I let go of things I cannot change.",
    "I am grounded and safe.",
    "Every breath brings me serenity.",
    "I focus on solutions, not problems.",
    "I am resilient and capable.",
    "I manage my time and energy wisely.",
    "I am surrounded by peaceful energy.",
    "I find joy in small moments.",
    "I release negativity and stress.",
    "I nurture my mind and body.",
    "I am balanced and harmonious.",
    "I approach life with calm confidence."
  ],
  anxious: [
    "I breathe in calm and breathe out anxiety.",
    "I trust myself to handle anything that comes.",
    "I am safe in this moment.",
    "I let go of worry and embrace peace.",
    "I am more than my anxious thoughts.",
    "Calmness is my natural state.",
    "I am centered and grounded.",
    "I focus on what I can control.",
    "I release fear and embrace faith.",
    "I am patient with myself.",
    "I choose thoughts that support me.",
    "I am confident in my decisions.",
    "I trust the timing of my life.",
    "I am capable and strong.",
    "I deserve peace and tranquility.",
    "I let go of what I cannot change.",
    "I am mindful of the present moment.",
    "I approach challenges with calmness.",
    "I am safe, I am calm, I am loved.",
    "I nurture my mind and heart with kindness."
  ],
  motivated: [
    "I am ready to take on new challenges.",
    "My energy fuels my success.",
    "I am focused and determined.",
    "I achieve my goals with confidence.",
    "I push forward with courage and drive.",
    "I am unstoppable in pursuit of my dreams.",
    "I stay committed to my path.",
    "I believe in my abilities.",
    "I take inspired action every day.",
    "I am disciplined and productive.",
    "I rise above obstacles easily.",
    "My passion motivates me.",
    "I am confident in my potential.",
    "I embrace challenges as opportunities.",
    "I am full of ambition and drive.",
    "I inspire myself and others.",
    "I accomplish my tasks with excellence.",
    "I am persistent and resilient.",
    "I turn dreams into reality.",
    "I am focused on growth and progress."
  ],
  grateful: [
    "I am grateful for the abundance in my life.",
    "I appreciate every little joy I encounter.",
    "My heart overflows with gratitude.",
    "I am thankful for my friends and family.",
    "I notice and cherish small blessings.",
    "Gratitude brings me peace.",
    "I am thankful for my health and strength.",
    "I celebrate the good in every day.",
    "I am grateful for the love surrounding me.",
    "Thankfulness fills my mind and heart.",
    "I appreciate the beauty in life.",
    "I am thankful for challenges that help me grow.",
    "I recognize and value kindness around me.",
    "Gratitude enhances my positivity.",
    "I am thankful for my achievements.",
    "I cherish each experience and lesson.",
    "I express gratitude freely.",
    "I am grateful for my present moment.",
    "I attract blessings with my gratitude.",
    "Thankfulness empowers me every day."
  ],
  calm: [
    "I am calm, centered, and at peace.",
    "My mind is quiet and relaxed.",
    "I flow with the rhythm of life.",
    "I release tension from my body.",
    "I am at ease with myself and others.",
    "Peace surrounds me wherever I go.",
    "I embrace serenity in every moment.",
    "I am in harmony with the universe.",
    "I breathe deeply and slowly.",
    "I am composed and confident.",
    "Tranquility fills my heart and mind.",
    "I let go of stress and worry.",
    "Calmness is my natural state.",
    "I create a peaceful environment around me.",
    "I am balanced and centered.",
    "I approach challenges with ease.",
    "I find stillness within.",
    "I release negative thoughts effortlessly.",
    "I am relaxed and patient.",
    "Peace flows through me constantly."
  ],
  confident: [
    "I believe in myself completely.",
    "I am capable of achieving greatness.",
    "I exude confidence in all that I do.",
    "I trust my abilities and decisions.",
    "I embrace my uniqueness.",
    "I face challenges with courage.",
    "I am proud of who I am.",
    "Confidence comes naturally to me.",
    "I am assertive and self-assured.",
    "I attract positive opportunities.",
    "I speak my truth with clarity.",
    "I radiate self-confidence.",
    "I stand tall in every situation.",
    "I trust myself to succeed.",
    "I am bold and courageous.",
    "I embrace my strengths.",
    "I am worthy of success and happiness.",
    "I act with confidence and clarity.",
    "I am resilient in the face of challenges.",
    "I shine with inner strength."
  ]
};

// -------------------------------
// Functions for Favorites (Firebase)
// -------------------------------

// User-specific favorites
function favoriteRef(id) {
  return doc(db, `users/${auth.currentUser.uid}/favorites/${id}`);
}

export async function addFavorite(id, text) {
  return await setDoc(favoriteRef(id), { text });
}

export async function removeFavorite(id) {
  return await deleteDoc(favoriteRef(id));
}

export async function getFavorites() {
  const snap = await getDocs(collection(db, `users/${auth.currentUser.uid}/favorites`));
  return snap.docs.map((d) => d.id);
}

// Save favorite globally (optional)
export async function saveFavoriteAffirmation(userId, affirmationText) {
  if (!userId) return;

  try {
    await addDoc(collection(db, "favorites"), {
      userId,
      affirmation: affirmationText,
      createdAt: serverTimestamp()
    });
    return true;
  } catch (error) {
    console.error("Error saving favorite:", error);
    return false;
  }
}

// -------------------------------
// NEW: Generate Dummy Affirmation
// -------------------------------
export async function generateAffirmation(mood) {
  if (!mood || !dummyAffirmations[mood]) return "Please select a valid mood.";

  // Pick a random sentence from the selected mood (20 sentences guaranteed)
  const affirmations = dummyAffirmations[mood];
  const randomIndex = Math.floor(Math.random() * affirmations.length);
  return affirmations[randomIndex];
}
