import { createSlice } from '@reduxjs/toolkit';
import { createSelector } from 'reselect'
import { RootState } from './store'

const initialState = {
  chatMap: {} as Record<string, { sender: 'user' | 'ai'; text: string }[]>,
}

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action) => {
      const { targetId, message } = action.payload;
      if (!state.chatMap[targetId]) {
        state.chatMap[targetId] = [];
      }
      state.chatMap[targetId].push(message);
    },
  },
});

export const selectChatMessagesByTargetId = (targetId: string) =>
  createSelector(
    (state: RootState) => state.chat.chatMap,
    (chatMap) => chatMap[targetId] || []
  )

export const { addMessage } = chatSlice.actions;
export default chatSlice.reducer;
