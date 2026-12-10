// Firebase configuration for 5-Team Tournament Manager
// Shared with your existing K&A Paid FPL Firebase project (office-fpl-league).
// Replace the placeholder strings below with the exact values from your
// K-A-FPL/public/firebase-config.js file (or simply copy that file over this one).

export const firebaseConfig = {
  apiKey: "AIzaSyBWl-1PysXg-2czxEarmXDiJV8HpmWOXIU",
  authDomain: "office-fpl-league.firebaseapp.com",
  projectId: "office-fpl-league",
  storageBucket: "office-fpl-league.firebasestorage.app",
  messagingSenderId: "292218025586",
  appId: "1:292218025586:web:5f8d366b3117fcb38474eb"
};

// Dedicated Firestore document path — completely isolated from your FPL collections!
export const TOURNAMENT_COLLECTION = "tournaments";
export const TOURNAMENT_DOC_ID = "five_team_v1";
