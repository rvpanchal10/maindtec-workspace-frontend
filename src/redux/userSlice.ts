import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';

interface UserState {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

const initialState: UserState = {
   firstName: 'Ravi',
  lastName: 'Panchal',
  email: 'ravipanchal.work@gmail.com',
  phone: '(123) 456-7890',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateUserProfile: (state, action: PayloadAction<UserState>) => {
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.email = action.payload.email;
      state.phone = action.payload.phone;
    },
  },
});

export const { updateUserProfile } = userSlice.actions;

export const selectUser = (state: RootState) => state.user;

export default userSlice.reducer;