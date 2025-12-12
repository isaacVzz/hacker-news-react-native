import type { ArticlesState } from "../src/store/articlesSlice";
import reducer, {
  deleteArticle,
  fetchSuccess,
  toggleFavorite,
} from "../src/store/articlesSlice";
import type { Article } from "../src/types/Article";

function makeState(overrides?: Partial<ArticlesState>): ArticlesState {
  return {
    byId: {},
    allIds: [],
    deletedIds: [],
    favoriteIds: [],
    loading: false,
    error: undefined,
    ...overrides,
  };
}

function makeArticle(
  id: string,
  createdAtTs: number,
  title = "title"
): Article {
  return {
    id,
    title,
    url: "https://example.com", // o null si quieres probar ese caso
    author: "author",
    createdAt: new Date(createdAtTs * 1000).toISOString(),
    createdAtTs,
  };
}

describe("articlesSlice", () => {
  test("toggleFavorite adds and removes", () => {
    const s1 = reducer(makeState(), toggleFavorite("a"));
    expect(s1.favoriteIds).toEqual(["a"]);

    const s2 = reducer(s1, toggleFavorite("a"));
    expect(s2.favoriteIds).toEqual([]);
  });

  test("deleteArticle persists deleted id and removes from allIds + favoriteIds", () => {
    const state = makeState({
      byId: { a: makeArticle("a", 100) },
      allIds: ["a"],
      favoriteIds: ["a"],
    });

    const next = reducer(state, deleteArticle("a"));

    expect(next.deletedIds).toContain("a");
    expect(next.allIds).not.toContain("a");
    expect(next.favoriteIds).not.toContain("a");
  });

  test("fetchSuccess filters deleted and sorts desc by createdAtTs", () => {
    const state = makeState({
      deletedIds: ["2"],
      byId: { "9": makeArticle("9", 900) },
    });

    const payload: Article[] = [
      makeArticle("1", 100),
      makeArticle("2", 200), // deleted -> no entra
      makeArticle("3", 300),
    ];

    const next = reducer(state, fetchSuccess(payload));

    expect(next.byId["2"]).toBeUndefined();
    expect(next.allIds).toEqual(["9", "3", "1"]);
  });
});
