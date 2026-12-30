// This file handles login, registration, and logout
// It talks to Firebase Authentication + Realtime Database

import { auth, db } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { ref, set, get } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

// Register a new user
// When user clicks "Create Account" on register form
window.registerUser = async function() {
  const username = document.getElementById('reg-username').value.trim();
  const email    = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const msgEl    = document.getElementById('auth-message');

  if (!username || !email || !password) {
    msgEl.textContent = "Please fill all fields.";
    return;
  }

  if (password.length < 6) {
    msgEl.textContent = "Password must be at least 6 characters.";
    return;
  }

  try {
    // Create user account in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Save extra user data (username, score) in Realtime Database
    // Firebase Auth only stores email/password — we store name and score separately
    // Badges/challenges are stored as objects (not arrays) so multiple
    // clients can add entries concurrently without overwriting each other.
    await set(ref(db, "users/" + user.uid), {
      username: username,
      email: email,
      score: 0,
      level: 1,
      progress: 0,
      badges: {},
      challengesCompleted: {},
      createdAt: new Date().toISOString()
    });

    msgEl.style.color = 'green';
    msgEl.textContent = "Account created! Logging you in...";

    // Load lobby after 1 second
    setTimeout(() => loadScreen('lobby-screen'), 1000);

  } catch (error) {
    // Firebase gives specific error codes
    if (error.code === 'auth/email-already-in-use') {
      msgEl.textContent = "Email already registered. Please login.";
    } else if (error.code === 'auth/weak-password') {
      msgEl.textContent = "Password too weak. Use at least 6 characters.";
    } else {
      msgEl.textContent = "Error: " + error.message;
    }
  }
}

// Login existing user
window.loginUser = async function() {
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const msgEl    = document.getElementById('auth-message');

  if (!email || !password) {
    msgEl.textContent = "Please enter email and password.";
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    // onAuthStateChanged below will handle loading the lobby
  } catch (error) {
    if (error.code === 'auth/user-not-found') {
      msgEl.textContent = "No account found. Please register.";
    } else if (error.code === 'auth/wrong-password') {
      msgEl.textContent = "Incorrect password. Try again.";
    } else {
      msgEl.textContent = "Error: " + error.message;
    }
  }
}

// Logout
window.logoutUser = async function() {
  await signOut(auth);
  loadScreen('auth-screen');
}

// Toggle between login and register forms
window.toggleForm = function() {
  const loginForm = document.getElementById('login-form');
  const regForm   = document.getElementById('register-form');
  loginForm.style.display = loginForm.style.display === 'none' ? 'block' : 'none';
  regForm.style.display   = regForm.style.display   === 'none' ? 'block' : 'none';
  document.getElementById('auth-message').textContent = '';
}

// Listen for auth state changes
// This runs whenever user logs in or logs out automatically
onAuthStateChanged(auth, async (user) => {
  if (user) {
    // User is logged in — get their data from Realtime Database
    const userSnap = await get(ref(db, "users/" + user.uid));
    if (userSnap.exists()) {
      const userData = userSnap.val();

      // Show their name and score in navigation
      document.getElementById('player-name').textContent  = userData.username;
      document.getElementById('player-score').textContent = userData.score + ' pts';

      // Store in window so other files can use it
      window.currentUser     = user;
      window.currentUserData = userData;
    }
    loadScreen('lobby-screen');
  }
});