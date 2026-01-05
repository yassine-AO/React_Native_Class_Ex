import { createSlice, nanoid } from '@reduxjs/toolkit';

// TP6: Global todo state using Redux Toolkit to share data between screens.
const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [
      {
        id: nanoid(),
        title: 'Review navigation patterns',
        description: 'Check TP4 and TP5 navigation wiring.',
        completed: false,
      },
      {
        id: nanoid(),
        title: 'Prepare offline dataset',
        description: 'Ensure TP7 has cached tasks available.',
        completed: true,
      },
    ],
  },
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(title, description = '') {
        return {
          payload: {
            id: nanoid(),
            title,
            description,
            completed: false,
          },
        };
      },
    },
    toggleTask(state, action) {
      const task = state.items.find((item) => item.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },
    updateTask(state, action) {
      const { id, changes } = action.payload;
      const task = state.items.find((item) => item.id === id);
      if (task) {
        Object.assign(task, changes);
      }
    },
  },
});

export const { addTask, toggleTask, updateTask } = todosSlice.actions;

export const selectTasks = (state) => state.todos.items;
export const selectTaskById = (state, id) =>
  state.todos.items.find((item) => item.id === id);

export default todosSlice.reducer;
