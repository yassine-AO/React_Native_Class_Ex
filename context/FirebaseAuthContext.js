import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  addUserTask,
  emailPasswordSignIn,
  emailPasswordSignUp,
  firebaseSignOut,
  observeAuthState,
  signInWithGoogleCredential,
  subscribeToUserTasks,
  toggleUserTask,
} from '../services/firebase';

/**
 * TP8: Firebase authentication + Firestore context wrapper.
 */
const FirebaseAuthContext = createContext({
  user: null,
  loading: true,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
  signInWithGoogle: async () => {},
  tasks: [],
  addTask: async () => {},
  setTaskCompleted: async () => {},
});

export const FirebaseAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = observeAuthState((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      return undefined;
    }

    const unsubscribe = subscribeToUserTasks(user.uid, setTasks);
    return unsubscribe;
  }, [user]);

  const value = useMemo(
    () => ({
      user,
      loading,
      tasks,
      signIn: (email, password) => emailPasswordSignIn(email, password),
      signUp: (email, password) => emailPasswordSignUp(email, password),
      signOut: () => firebaseSignOut(),
      signInWithGoogle: (idToken, accessToken) => signInWithGoogleCredential(idToken, accessToken),
      addTask: (title) => (user ? addUserTask(user.uid, title) : Promise.reject('No user signed in')),
      setTaskCompleted: (taskId, completed) =>
        user ? toggleUserTask(user.uid, taskId, completed) : Promise.reject('No user signed in'),
    }),
    [user, loading, tasks]
  );

  return <FirebaseAuthContext.Provider value={value}>{children}</FirebaseAuthContext.Provider>;
};

export const useFirebaseAuth = () => useContext(FirebaseAuthContext);
