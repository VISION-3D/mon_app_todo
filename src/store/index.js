import { configureStore, createSlice } from "@reduxjs/toolkit";

// Slice pour gérer les tâches
const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    list: [],      // <-- vide au démarrage
    filter: "all"  // filtre initial
  },
  reducers: {
    addTask(state, action) {
      state.list.push({ id: Date.now(), description: action.payload, isDone: false });
    },
    toggleTask(state, action) {
      const task = state.list.find(t => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask(state, action) {
      const { id, newDescription } = action.payload;
      const task = state.list.find(t => t.id === id);
      if (task) task.description = newDescription;
    },
    setFilter(state, action) {
      state.filter = action.payload;
    }
  }
});

// Export des actions et du store
export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions;
export const store = configureStore({
  reducer: { tasks: tasksSlice.reducer }
});
