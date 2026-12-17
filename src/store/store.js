import { configureStore } from '@reduxjs/toolkit';
import savedReducer from './savedSlice';
import authReducer from './authSlice';

const stored = localStorage.getItem('saved');

const store = configureStore({
  reducer: {
    saved: savedReducer,
    auth: authReducer,
  },
  preloadedState: {
    saved: stored ? JSON.parse(stored) : [],
  },
});

store.subscribe(() => {
  localStorage.setItem('saved', JSON.stringify(store.getState().saved));
});

export default store;