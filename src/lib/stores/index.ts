import { configureStore } from '@reduxjs/toolkit';

import paymentReducer from './features/payment/payment.slice';
import preferenceReducer from './features/preference/preference.slice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      preference: preferenceReducer,
      payment: paymentReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = AppStore['dispatch'];
