import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppTabs from './AppTabs';
import DetailsScreen from '../screens/TP4/DetailsScreen';

// TP4: Stack navigator wrapping tabs to demonstrate stack + tabs combination.
const Stack = createNativeStackNavigator();

const TP4Navigator = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="TP4Tabs"
      component={AppTabs}
      options={{ headerShown: false }}
    />
    <Stack.Screen name="Details" component={DetailsScreen} />
  </Stack.Navigator>
);

export default TP4Navigator;
