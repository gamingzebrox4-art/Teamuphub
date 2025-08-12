import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { 
  persistStore, 
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

// Import slices
import authSlice from './slices/authSlice';
import profileSlice from './slices/profileSlice';
import teamsSlice from './slices/teamsSlice';
import projectsSlice from './slices/projectsSlice';
import bidsSlice from './slices/bidsSlice';
import uiSlice from './slices/uiSlice';

// Combine reducers
const rootReducer = combineReducers({
  auth: authSlice,
  profile: profileSlice,
  teams: teamsSlice,
  projects: projectsSlice,
  bids: bidsSlice,
  ui: uiSlice,
});

// Persist config - only persist safe, non-sensitive data
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['profile', 'ui'], // Only persist profile and UI state
  blacklist: ['auth'], // Don't persist auth tokens (use httpOnly cookies instead)
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
      // Add RTK Query middleware if using RTK Query
      // .concat(apiSlice.middleware)
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export const persistor = persistStore(store);

// Infer types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;