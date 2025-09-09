import { configureStore } from '@reduxjs/toolkit';
import cryptoReducer from './slices/cryptoSlice';
import { predictionApi } from './slices/apiSlice';
import authReducer from './slices/authSlice';
import { activeApi } from './slices/activeSlice';
import userReducer from './slices/userSlice'

export const store = configureStore({
  reducer: {
    crypto: cryptoReducer,
    auth: authReducer,
    user: userReducer,
    [predictionApi.reducerPath]: predictionApi.reducer, 
    [activeApi.reducerPath]: activeApi.reducer,   
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
  .concat(predictionApi.middleware)
  .concat(activeApi.middleware),
  
});
