import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Article } from "../types/Article";

export interface ArticlesState {
  byId: Record<string, Article>;
  allIds: string[];
  deletedIds: string[];
  favoriteIds: string[];
  loading: boolean;
  error?: string;
}

const initialState: ArticlesState = {
  byId: {},
  allIds: [],
  deletedIds: [],
  favoriteIds: [],
  loading: false,
};

export const articlesSlice = createSlice({
  name: "articles",
  initialState,
  reducers: {
    hydrate(_state, action: PayloadAction<ArticlesState>) {
      return action.payload;
    },

    fetchStart(state) {
      state.loading = true;
      state.error = undefined;
    },
    fetchSuccess(state, action: PayloadAction<Article[]>) {
      state.loading = false;

      const filtered = action.payload.filter(
        (a) => !state.deletedIds.includes(a.id)
      );

      filtered.forEach((article) => {
        state.byId[article.id] = article;
      });

      state.allIds = Object.values(state.byId)
        .filter((article) => !state.deletedIds.includes(article.id))
        .sort((a, b) => b.createdAtTs - a.createdAtTs)
        .map((a) => a.id);
    },
    fetchFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    deleteArticle(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (!state.deletedIds.includes(id)) {
        state.deletedIds.push(id);
      }
      state.favoriteIds = state.favoriteIds.filter((x) => x !== id);
      state.allIds = state.allIds.filter((x) => x !== id);
    },
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.favoriteIds.includes(id)) {
        state.favoriteIds = state.favoriteIds.filter((x) => x !== id);
      } else {
        state.favoriteIds.push(id);
      }
    },
    restoreArticle(state, action: PayloadAction<string>) {
      const id = action.payload;

      state.deletedIds = state.deletedIds.filter((x) => x !== id);

      if (state.byId[id]) {
        const visibleArticles = Object.values(state.byId)
          .filter((a) => !state.deletedIds.includes(a.id))
          .sort((a, b) => b.createdAtTs - a.createdAtTs);

        state.allIds = visibleArticles.map((a) => a.id);
      }
    },

    purgeDeleted(state, action: PayloadAction<string>) {
      const id = action.payload;

      state.deletedIds = state.deletedIds.filter((x) => x !== id);

      state.favoriteIds = state.favoriteIds.filter((x) => x !== id);

      state.allIds = state.allIds.filter((x) => x !== id);

      delete state.byId[id];
    },
  },
});

export const {
  hydrate,
  fetchStart,
  fetchSuccess,
  fetchFailure,
  deleteArticle,
  toggleFavorite,
  restoreArticle,
  purgeDeleted,
} = articlesSlice.actions;

export default articlesSlice.reducer;
