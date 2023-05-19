import { configureStore } from "@reduxjs/toolkit";
import { authReducer, navReducer } from "./features";
// ...

export const store = configureStore({
  reducer: {
    auth: authReducer,
    nav: navReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
