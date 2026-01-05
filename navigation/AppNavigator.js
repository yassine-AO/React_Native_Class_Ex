import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainMenuScreen from '../screens/MainMenuScreen';
import TP4Navigator from './TP4Navigator';
import TP5Navigator from './TP5Navigator';
import TP6Navigator from './TP6Navigator';
import TP7Navigator from './TP7Navigator';
import TP8Navigator from './TP8Navigator';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Main" component={MainMenuScreen} options={{ title: 'TP Overview' }} />
      <Stack.Screen name="TP4" component={TP4Navigator} options={{ headerShown: false }} />
      <Stack.Screen name="TP5" component={TP5Navigator} options={{ headerShown: false }} />
      <Stack.Screen name="TP6" component={TP6Navigator} options={{ headerShown: false }} />
      <Stack.Screen name="TP7" component={TP7Navigator} options={{ headerShown: false }} />
      <Stack.Screen name="TP8" component={TP8Navigator} options={{ headerShown: false }} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
