import type { User } from '@features/auth/types/user';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type AuthState = {
  user: User | null;
  accessToken: string | null;
};

const initialState: AuthState = {
  user: null,
  accessToken: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    setAccessToken: (state, action: PayloadAction<string | null>) => {
      state.accessToken = action.payload;
    },
    resetAuth: state => {
      state.user = null;
      state.accessToken = null;
    },
  },
});

export const { setUser, setAccessToken, resetAuth } = authSlice.actions;

export default authSlice.reducer;
