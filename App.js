import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as ReduxProvider } from 'react-redux';
import AppNavigator from './navigation/AppNavigator';
import store from './store/store';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { FirebaseAuthProvider } from './context/FirebaseAuthContext';

const App = () => {
  return (
    <ReduxProvider store={store}>
      <ThemeProvider>
        <AuthProvider>
          <FirebaseAuthProvider>
            <SafeAreaProvider>
              <StatusBar style="light" />
              <AppNavigator />
            </SafeAreaProvider>
          </FirebaseAuthProvider>
        </AuthProvider>
      </ThemeProvider>
    </ReduxProvider>
  );
};

export default App;
