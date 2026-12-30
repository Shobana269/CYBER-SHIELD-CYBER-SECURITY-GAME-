import { UserProfile, QuizResponse, ChallengeProgress, LeaderboardEntry } from './database-schema';

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyC71wH8wpKeW1fNtClu2EwdT_N1cmXlolo",
  authDomain: "cybersecurity-game-f7424.firebaseapp.com",
  databaseURL: "https://cybersecurity-game-f7424-default-rtdb.firebaseio.com",
  projectId: "cybersecurity-game-f7424",
  storageBucket: "cybersecurity-game-f7424.appspot.com",
  messagingSenderId: "108960482149",
  appId: "1:108960482149:web:b9ad88a606913d6c85978c"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
