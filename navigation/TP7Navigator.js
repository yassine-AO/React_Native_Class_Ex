import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TodoListFetchScreen from '../screens/TP7/TodoListFetchScreen';
import TodoListOfflineScreen from '../screens/TP7/TodoListOfflineScreen';

// TP7: Stack handling online/offline task lists with persistence.
const Stack = createNativeStackNavigator();

const TP7Navigator = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="RemoteTasks"
      component={TodoListFetchScreen}
      options={{ title: 'Remote Tasks' }}
    />
    <Stack.Screen
      name="OfflineTasks"
      component={TodoListOfflineScreen}
      options={{ title: 'Offline Tasks' }}
    />
  </Stack.Navigator>
);

export default TP7Navigator;
