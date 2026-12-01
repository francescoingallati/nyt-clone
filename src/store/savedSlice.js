import { createSlice } from '@reduxjs/toolkit';

const savedSlice = createSlice({
  name: 'saved',
  initialState: [],
  reducers: {
    toggleSaved(state, action) {
      const article = action.payload;
      const index = state.findIndex((a) => a.uri === article.uri);
      if (index === -1) {
        state.push(article);
      } else {
        state.splice(index, 1);
      }
    },
  },
});

export const { toggleSaved } = savedSlice.actions;
export default savedSlice.reducer;