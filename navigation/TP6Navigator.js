import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TodoListScreen from '../screens/TP6/TodoListScreen';
import TodoDetailsScreen from '../screens/TP6/TodoDetailsScreen';

// TP6: Stack navigator showing shared Redux state across screens.
const Stack = createNativeStackNavigator();

const TP6Navigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="TodoList" component={TodoListScreen} options={{ title: 'Redux Todo List' }} />
    <Stack.Screen name="TodoDetails" component={TodoDetailsScreen} options={{ title: 'Todo Details' }} />
  </Stack.Navigator>
);

export default TP6Navigator;
