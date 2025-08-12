import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import authReducer from '../slices/authSlice.js'
import profileReducer from '../slices/profileSlice.js'
import teamsReducer from '../slices/teamsSlice.js'
import projectsReducer from '../slices/projectsSlice.js'
import bidsReducer from '../slices/bidsSlice.js'
import uiReducer from '../slices/uiSlice.js'

const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'profile', 'ui'],
}

const rootReducer = combineReducers({
  auth: authReducer,
  profile: profileReducer,
  teams: teamsReducer,
  projects: projectsReducer,
  bids: bidsReducer,
  ui: uiReducer,
})

const persistedReducer = persistReducer(rootPersistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefault) => getDefault({ serializableCheck: false }),
})

export const persistor = persistStore(store)

export const AppDispatch = store.dispatch

export const RootState = store.getState