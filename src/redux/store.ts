import { configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import projectsReducer from './projectsSlice';
import chatReducer from './chatSlice';
import userReducer from './userSlice'; 

export const store = configureStore({
  reducer: {
    projects: projectsReducer,
    chat: chatReducer,
    user: userReducer, 
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();