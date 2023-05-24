import { configureStore } from "@reduxjs/toolkit";
import { authReducer, navReducer, loaderReducer, basicCheckReducer } from "./features";
// ...

export const store = configureStore({
  reducer: {
    auth: authReducer,
    nav: navReducer,
    loader: loaderReducer,
    basicCheck: basicCheckReducer
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
