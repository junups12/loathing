import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDtq-3AudAPPKI_22447DOvqeUBOXcSTHQ",
  authDomain: "wall-2b11f.firebaseapp.com",
  projectId: "wall-2b11f",
  storageBucket: "wall-2b11f.firebasestorage.app",
  messagingSenderId: "248457277550",
  appId: "1:248457277550:web:efa54e02e09fbed05f367f"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);