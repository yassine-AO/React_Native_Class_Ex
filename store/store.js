import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';

// TP6: Central Redux store exposing the todos slice.
const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

export default store;
