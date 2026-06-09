import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged } from "firebase/auth";
import { getFirestore, collection, addDoc, Timestamp } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCi0ECko4vW5sxFYzZfVME-_HfUnHrvnlY",
  authDomain: "carenexus-f4cd8.firebaseapp.com",
  projectId: "carenexus-f4cd8",
  storageBucket: "carenexus-f4cd8.firebasestorage.app",
  messagingSenderId: "224032523287",
  appId: "1:224032523287:web:3d1a0412edc2b430cdc852"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Auth Functions
export const loginUser = (email, password) => signInWithEmailAndPassword(auth, email, password);
export const registerUser = (email, password) => createUserWithEmailAndPassword(auth, email, password);
export const resetUserPassword = (email) => sendPasswordResetEmail(auth, email);
export const logoutUser = () => signOut(auth);
export const onAuthChange = (callback) => onAuthStateChanged(auth, callback);

// Firestore Collections
export const birthCollection = collection(db, "birthRegistrations");
export const antenatalCollection = collection(db, "antenatalRegistrations");

// Firestore Functions
export const addBirthRecord = async (data) => {
  return await addDoc(birthCollection, { 
    ...data, 
    createdAt: Timestamp.now(),
    userId: auth.currentUser?.uid 
  });
};

export const addAntenatalRecord = async (data) => {
  return await addDoc(antenatalCollection, { 
    ...data, 
    createdAt: Timestamp.now(),
    userId: auth.currentUser?.uid 
  });
};