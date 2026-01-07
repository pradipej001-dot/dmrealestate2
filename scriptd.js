// Firebase App + App Check initialization (ES module)
// Add this to your HTML with: <script type="module" src="scriptd.js"></script>

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { initializeAppCheck, ReCaptchaV3Provider, getToken } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app-check.js";

// TODO: replace with your real Firebase config
const firebaseConfig = {
  apiKey: "REPLACE_WITH_YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "G-MEASUREMENT_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize App Check with reCAPTCHA v3 provider
const appCheck = initializeAppCheck(app, {
  provider: new ReCaptchaV3Provider('abcdefghijklmnopqrstuvwxy-1234567890abcd'),
  isTokenAutoRefreshEnabled: true
});

// Optional: fetch and log a token to verify App Check is working
getToken(appCheck, /* forceRefresh */ false)
  .then(tokenResponse => {
    console.log('App Check token obtained:', tokenResponse.token ? '[REDACTED]' : 'no-token');
  })
  .catch(err => {
    console.warn('App Check token fetch failed:', err);
  });

// Expose for debugging/testing
window.__firebaseApp = app;
window.__firebaseAppCheck = appCheck;
