const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// --- Pakistani Roast Data ---
const roasts = [
  "Bhai tu sirf Netflix ka hero hai, real life mein zero! 😂",
  "Teri photo dekh ke Rishta Aunty ne number block kar diya 💀",
  "Tu itna boring hai ke ghadi bhi tere saath slow ho jaati hai ⏰",
  "Log kya kahenge? Log hass rahe hain bhai! 😭",
  "Teri loyalty score se zyada meri bijli ka bill hai 🔌",
  "Tu burgar bhi nahi, seedha paratha hai bhai!",
  "Tujhe dekh ke Shrek ne bhi unfollow kar diya 🧅",
  "Tera soulmate? Aloo wali Biryani — dono ek hi dum mein phoot jaate ho! 🍛",
];

// --- Pakistani Meme Data ---
const memes = [
  { type: "gif", label: "Aamir Liaquat Shocked", url: "https://media.giphy.com/media/l1J9GIXk9w7OYsd4A/giphy.gif" },
  { type: "gif", label: "Aunty Gormint", url: "https://media.giphy.com/media/l41lI4bYmcsPJX9Go/giphy.gif" },
  { type: "gif", label: "Pawri Ho Rahi Hai", url: "https://media.giphy.com/media/3o7TKTDn976rzVgky4/giphy.gif" },
  { type: "gif", label: "Pakistani Drama Slap", url: "https://media.giphy.com/media/xT9IgG50Lg7rusXgA0/giphy.gif" },
  { type: "gif", label: "Crying Baby", url: "https://media.giphy.com/media/d2lcHJTG5Tscg/giphy.gif" },
];

// --- Voice Lines (text for browser speech synthesis) ---
const voiceLines = [
  "Bhai, yeh kya scene hai! Tera soulmate toh aloo biryani nikla!",
  "Maza aa gaya! Teri love life se zyada maza mere biryani mein hai!",
  "Yaar, Log kya kahenge? Log toh hass hass ke lotpot ho gaye!",
  "Congratulations bhai! Tu officially duniya ka sabse bada simp hai!",
  "Teri rishta file reject ho gayi. Aunty ne khud kaha — nahin chalega!",
];

// --- Fake Analysis Steps ---
const analysisSteps = [
  "Rishta Aunties se consultation ho rahi hai... ❤️",
  "Kala Jadu ka status check ho raha hai... 🔮",
  "Chai addiction level analyze ho raha hai... ☕",
  "Log Kya Kahenge index calculate ho raha hai... 👀",
  "Burger aur Paindu traits scan ho rahe hain... 🍔",
  "Satellite se secret database access ho rahi hai... 🛰️",
  "Phuppo ki gossip database consult ho rahi hai... 💬",
  "Final love compatibility calculate ho rahi hai... 💻",
];

// --- Stats Generator ---
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateStats() {
  return {
    simpLevel: randomBetween(70, 100),
    redFlagCount: randomBetween(5, 20),
    deluluScore: randomBetween(60, 100),
    toxicityPercent: randomBetween(50, 99),
    burgerLevel: randomBetween(20, 100),
    painduPercent: randomBetween(10, 100),
    rishtaAuntyApproval: randomBetween(-10, 15),
    loyaltyScore: randomBetween(1, 30),
  };
}

// =====================
//        ROUTES
// =====================

// GET /api/analysis - returns fake analysis steps + roast + meme + voice
app.get("/api/analysis", (req, res) => {
  const roast = roasts[Math.floor(Math.random() * roasts.length)];
  const meme = memes[Math.floor(Math.random() * memes.length)];
  const voice = voiceLines[Math.floor(Math.random() * voiceLines.length)];
  const stats = generateStats();

  res.json({
    steps: analysisSteps,
    roast,
    meme,
    voice,
    stats,
    soulmate: "Aloo Wali Biryani 🍛",
  });
});

// GET /api/meme - returns a single random meme
app.get("/api/meme", (req, res) => {
  const meme = memes[Math.floor(Math.random() * memes.length)];
  res.json(meme);
});

app.listen(PORT, () => {
  console.log(`🌶️  Soulmate Scanner Backend running on http://localhost:${PORT}`);
});
