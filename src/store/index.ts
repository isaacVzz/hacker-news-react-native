import { configureStore } from "@reduxjs/toolkit";
import articlesReducer, { ArticlesState } from "./articlesSlice";

export interface RootState {
  articles: ArticlesState;
}

export const store = configureStore({
  reducer: {
    articles: articlesReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
