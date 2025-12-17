import { createSlice } from '@reduxjs/toolkit';

type TState = {
  completed: boolean;
};

const initialState: TState = {
  completed: false,
};

export const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    skipOnboarding: state => {
      state.completed = true;
    },
    completeOnboarding: state => {
      state.completed = true;
    },
  },
});

export const { skipOnboarding, completeOnboarding } = onboardingSlice.actions;

export default onboardingSlice.reducer;
