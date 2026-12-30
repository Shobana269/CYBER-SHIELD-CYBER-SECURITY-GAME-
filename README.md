# CyberShield — Interactive SOC Simulation Hub

End-to-end Security Operations Center (SOC) simulation hub and interactive cybersecurity training application built with React, TypeScript, Motion, and Firebase.

## Architecture

- **`frontend/`**: React + TypeScript application featuring a responsive Bento UI grid, Motion animations, and an HTML5 particle canvas background.
- **`js/`**: Client-side simulation logic and Firebase configuration (`js/firebase-config.ts`) connecting authentication and Realtime Database.
- **`css/`**: Custom styling for the Bento layout, dark-mode SOC dashboard, and interactive lab components.
- **`index.html` & `package.json`**: Root entry point, Vite/Node scripts, and dependency manifest (`node_modules/` excluded via `.gitignore`).
- **Error Handling & Persistence**: Wrapped in a React `ErrorBoundary` for resilient rendering, with player XP and leaderboard state persisted via `localStorage`.

## Security & Authentication

- **Firebase Authentication**: Secures user access and simulation sessions.
- **Realtime Database Rules**: Access is gated behind authenticated rules (`auth != null`) rather than open Test Mode.
- **Secret Management**: Client-side Firebase Web API keys are public identifiers by design; `.env` and `node_modules/` are ignored via `.gitignore`.

## Quickstart (Windows / cmd)

```cmd
git clone [https://github.com/Shobana269/CYBER-SHIELD-CYBER-SECURITY-GAME-.git](https://github.com/Shobana269/CYBER-SHIELD-CYBER-SECURITY-GAME-.git)
cd CYBER-SHIELD-CYBER-SECURITY-GAME-
npm install
npm start
