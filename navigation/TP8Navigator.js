import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/TP8/LoginScreen';
import HomeScreen from '../screens/TP8/HomeScreen';
import ProfileScreen from '../screens/TP8/ProfileScreen';
import { useFirebaseAuth } from '../context/FirebaseAuthContext';

// TP8: Stack navigator switching between auth flow and Firestore task management.
const Stack = createNativeStackNavigator();

const AuthStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="TP8Login"
      component={LoginScreen}
      options={{ title: 'TP8 Login', headerShown: false }}
    />
  </Stack.Navigator>
);

const AppStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="TP8Home"
      component={HomeScreen}
      options={{ title: 'Firebase Tasks', headerShown: false }}
    />
    <Stack.Screen name="TP8Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
  </Stack.Navigator>
);

const TP8Navigator = () => {
  const { user, loading } = useFirebaseAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#020617' }}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </View>
    );
  }

  return user ? <AppStack /> : <AuthStack />;
};

export default TP8Navigator;
