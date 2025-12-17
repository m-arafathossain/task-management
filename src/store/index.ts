import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

import onboardingReducer from './slices/onboardingSlice';
import authReducer from './slices/authSlice';
import { baseApi } from '@store/api/baseApi';
import { setupListeners } from '@reduxjs/toolkit/query';

const persistedOnboarding = persistReducer(
  { key: 'onboarding', storage: AsyncStorage },
  onboardingReducer,
);

const persistedAuth = persistReducer({ key: 'auth', storage: AsyncStorage }, authReducer);

export const store = configureStore({
  reducer: {
    onboarding: persistedOnboarding,
    auth: persistedAuth,

    [baseApi.reducerPath]: baseApi.reducer,
  },

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(baseApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const persistor = persistStore(store);
