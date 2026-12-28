import { configureStore } from '@reduxjs/toolkit';
import savedReducer from './savedSlice';
import authReducer from './authSlice';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const stored = loadFromStorage('saved', []);

const store = configureStore({
  reducer: {
    saved: savedReducer,
    auth: authReducer,
  },
  preloadedState: {
    saved: Array.isArray(stored) ? stored : [],
  },
});

store.subscribe(() => {
  const { saved, auth } = store.getState();
  saveToStorage('saved', saved);
  saveToStorage('user', auth.user);
});

export default store;