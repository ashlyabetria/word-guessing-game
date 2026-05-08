
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD3oqLV_EgfKRJTHBIHVT3rVG7eyLrO7Xg",
  authDomain: "wordguessinggame-fabfe.firebaseapp.com",
  projectId: "wordguessinggame-fabfe",
  storageBucket: "wordguessinggame-fabfe.firebasestorage.app",
  messagingSenderId: "233633221950",
  appId: "1:233633221950:web:f36319d9f2e9179ff0306f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);