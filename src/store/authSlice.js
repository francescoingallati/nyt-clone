import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const stored = loadFromStorage('user', null);
const savedUser = typeof stored?.name === 'string' ? stored : null;

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: savedUser },
  reducers: {
    login(state, action) {
      state.user = action.payload;
    },
    logout(state) {
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;