import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: loadFromStorage('user', null) },
  reducers: {
    login(state, action) {
      state.user = action.payload;
      saveToStorage('user', action.payload);
    },
    logout(state) {
      state.user = null;
      saveToStorage('user', null);
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;