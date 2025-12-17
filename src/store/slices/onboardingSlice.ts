import { createSlice } from '@reduxjs/toolkit';

type TState = {
  order: number;
  completed: boolean;
};
const initialState: TState = {
  order: 0,
  completed: false,
};

export const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    incrementOnboardingOrder: state => {
      state.order = state.order + 1;
    },
    decrementOnboardingOrder: state => {
      state.order = state.order - 1;
    },
    setOnboardingComplete: state => {
      state.completed = true;
    },
  },
});

export const { incrementOnboardingOrder, decrementOnboardingOrder, setOnboardingComplete } =
  onboardingSlice.actions;

export default onboardingSlice.reducer;
