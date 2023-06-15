import { configureStore } from "@reduxjs/toolkit";
import {
  navReducer,
  loaderReducer,
  basicCheckReducer,
  limitMasterReducer,
  dataMasterReducer,
} from "./features";
// ...

export const store = configureStore({
  reducer: {
    nav: navReducer,
    loader: loaderReducer,
    basicCheck: basicCheckReducer,
    limitMaster: limitMasterReducer,
    dataMaster: dataMasterReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
