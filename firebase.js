
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app-check.js";

const firebaseConfig = {
  apiKey: "AIzaSyCAmyoDuNGwZ6qKnor22TWpMVtslYwO2FA",
  authDomain: "balaji-mart-dbd75.firebaseapp.com",
  projectId: "balaji-mart-dbd75",
  storageBucket: "balaji-mart-dbd75.firebasestorage.app",
  messagingSenderId: "681562049572",
  appId: "1:681562049572:web:61237a842fae88e51e9cb1"
};

const app = initializeApp(firebaseConfig);

// Firebase App Check
initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider(
    
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app-check.js";

const firebaseConfig = {
  apiKey: "AIzaSyCAmyoDuNGwZ6qKnor22TWpMVtslYwO2FA",
  authDomain: "balaji-mart-dbd75.firebaseapp.com",
  projectId: "balaji-mart-dbd75",
  storageBucket: "balaji-mart-dbd75.firebasestorage.app",
  messagingSenderId: "681562049572",
  appId: "1:681562049572:web:61237a842fae88e51e9cb1"
};

const app = initializeApp(firebaseConfig);

// Firebase App Check
initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider(
    "6LcaOlMuAAAAAIcGiXSWXVmZ3_4urabCi7ZwsfD5"
  ),
  isTokenAutoRefreshEnabled: true
});

export const auth = getAuth(app);
export const db = getFirestore(app);

  ),
  isTokenAutoRefreshEnabled: true
});

export const auth = getAuth(app);
export const db = getFirestore(app);
