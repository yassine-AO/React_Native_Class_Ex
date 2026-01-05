import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import LoginScreen from '../screens/TP5/LoginScreen';
import ProfileScreen from '../screens/TP5/ProfileScreen';
import { useAuth } from '../context/AuthContext';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

const TP5Drawer = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#111827' },
        headerTintColor: '#f9fafb',
        drawerActiveTintColor: '#2563eb',
        drawerStyle: { backgroundColor: '#0f172a' },
        sceneContainerStyle: { backgroundColor: '#0b1120' },
      }}
    >
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'TP5 Profile' }}
      />
    </Drawer.Navigator>
  );
};

const TP5Navigator = () => {
  const { user } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <Stack.Screen
          name="TP5Login"
          component={LoginScreen}
          options={{ headerShown: true, title: 'TP5 Login' }}
        />
      ) : null}
      <Stack.Screen name="TP5Drawer" component={TP5Drawer} />
    </Stack.Navigator>
  );
};

export default TP5Navigator;
