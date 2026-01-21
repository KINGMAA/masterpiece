// firebase-init.js (for normal HTML + Live Server)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAIhRbLl7LRxT12KJLrkmXjHle3lCj_DVI",
  authDomain: "masterpiece-scores.firebaseapp.com",
  projectId: "masterpiece-scores",
  storageBucket: "masterpiece-scores.firebasestorage.app",
  messagingSenderId: "426556089070",
  appId: "1:426556089070:web:7bdf28b569ace91fc209ff"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
