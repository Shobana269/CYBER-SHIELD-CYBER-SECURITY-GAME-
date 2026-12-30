const STORAGE_KEY = "cybershield_leaderboard_v1";

export function saveScore({ mode, score, details }) {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const entry = {
      id: Date.now(),
      mode,
      score,
      details,
      playedAt: new Date().toLocaleString(),
    };
    const updated = [entry, ...existing]
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Failed to save leaderboard score:", err);
  }
}

export function getScores() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function clearScores() {
  localStorage.removeItem(STORAGE_KEY);
}

const leaderboard = { saveScore, getScores, clearScores };
export default leaderboard;