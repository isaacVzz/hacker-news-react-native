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

      console.log("delatados", state.deletedIds);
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
      console.log(state.allIds);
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

      // quitar de deleted
      state.deletedIds = state.deletedIds.filter((x) => x !== id);

      // si el artículo existe en byId, volver a meterlo en la lista visible
      if (state.byId[id]) {
        const visibleArticles = Object.values(state.byId)
          .filter((a) => !state.deletedIds.includes(a.id))
          .sort((a, b) => b.createdAtTs - a.createdAtTs);

        state.allIds = visibleArticles.map((a) => a.id);
      }
    },

    purgeDeleted(state, action: PayloadAction<string>) {
      const id = action.payload;

      // quitar de deleted
      state.deletedIds = state.deletedIds.filter((x) => x !== id);

      // quitar de favoritos por si acaso
      state.favoriteIds = state.favoriteIds.filter((x) => x !== id);

      // quitar de lista visible (por si acaso)
      state.allIds = state.allIds.filter((x) => x !== id);

      // borrar definitivamente del cache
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
