import Constants from 'expo-constants';
import { getApps, initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  getReactNativePersistence,
  onAuthStateChanged,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut,
  initializeAuth,
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  addDoc,
  collection,
  doc,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';

// TP8: Firebase helpers for auth + Firestore task management.
const extra = Constants.expoConfig?.extra ?? {};
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? extra.firebaseApiKey ?? 'YOUR_FIREBASE_API_KEY',
  authDomain:
    process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? extra.firebaseAuthDomain ?? 'YOUR_FIREBASE_AUTH_DOMAIN',
  projectId:
    process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? extra.firebaseProjectId ?? 'YOUR_FIREBASE_PROJECT_ID',
  storageBucket:
    process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? extra.firebaseStorageBucket ?? 'YOUR_FIREBASE_STORAGE_BUCKET',
  messagingSenderId:
    process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ??
    extra.firebaseMessagingSenderId ??
    'YOUR_FIREBASE_MESSAGING_SENDER_ID',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? extra.firebaseAppId ?? 'YOUR_FIREBASE_APP_ID',
};

let appInstance;
let authInstance;
let firestoreInstance;

export const ensureFirebase = () => {
  if (!appInstance) {
    if (!getApps().length) {
      appInstance = initializeApp(firebaseConfig);
    } else {
      [appInstance] = getApps();
    }
  }

  if (!authInstance) {
    try {
      authInstance = initializeAuth(appInstance, {
        persistence: getReactNativePersistence(AsyncStorage),
      });
    } catch (error) {
      authInstance = getAuth(appInstance);
    }
  }

  if (!firestoreInstance) {
    firestoreInstance = getFirestore(appInstance);
  }

  return { app: appInstance, auth: authInstance, db: firestoreInstance };
};

export const observeAuthState = (callback) => {
  const { auth } = ensureFirebase();
  return onAuthStateChanged(auth, callback);
};

export const emailPasswordSignIn = async (email, password) => {
  const { auth } = ensureFirebase();
  return signInWithEmailAndPassword(auth, email, password);
};

export const emailPasswordSignUp = async (email, password) => {
  const { auth } = ensureFirebase();
  return createUserWithEmailAndPassword(auth, email, password);
};

export const firebaseSignOut = async () => {
  const { auth } = ensureFirebase();
  await signOut(auth);
};

export const signInWithGoogleCredential = async (idToken, accessToken) => {
  const { auth } = ensureFirebase();
  const credential = GoogleAuthProvider.credential(idToken, accessToken);
  return signInWithCredential(auth, credential);
};

const getTaskCollection = (uid) => {
  const { db } = ensureFirebase();
  return collection(db, 'users', uid, 'tasks');
};

export const subscribeToUserTasks = (uid, callback) => {
  const collRef = getTaskCollection(uid);
  return onSnapshot(collRef, (snapshot) => {
    const items = snapshot.docs.map((docSnapshot) => ({
      id: docSnapshot.id,
      ...docSnapshot.data(),
    }));
    callback(items);
  });
};

export const addUserTask = async (uid, title) => {
  const collRef = getTaskCollection(uid);
  await addDoc(collRef, {
    title,
    completed: false,
    createdAt: serverTimestamp(),
  });
};

export const toggleUserTask = async (uid, taskId, completed) => {
  const { db } = ensureFirebase();
  const taskRef = doc(db, 'users', uid, 'tasks', taskId);
  await updateDoc(taskRef, {
    completed,
    updatedAt: serverTimestamp(),
  });
};

export const GOOGLE_AUTH_CONFIG = {
  expoClientId:
    process.env.EXPO_PUBLIC_GOOGLE_EXPO_CLIENT_ID ??
    extra.googleExpoClientId ??
    'YOUR_GOOGLE_EXPO_CLIENT_ID',
  iosClientId:
    process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? extra.googleIosClientId ?? 'YOUR_GOOGLE_IOS_CLIENT_ID',
  androidClientId:
    process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ??
    extra.googleAndroidClientId ??
    'YOUR_GOOGLE_ANDROID_CLIENT_ID',
  webClientId:
    process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? extra.googleWebClientId ?? 'YOUR_GOOGLE_WEB_CLIENT_ID',
};
