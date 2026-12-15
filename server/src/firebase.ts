// Firebase Admin: lets our server check that a login token is real.
// Checking a token only needs our project ID (Google's public keys do the rest).
import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const app = initializeApp({ projectId: process.env.FIREBASE_PROJECT_ID });

export const firebaseAuth = getAuth(app);