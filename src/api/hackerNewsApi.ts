import { Article } from "../types/Article";

const HN_URL = "https://hn.algolia.com/api/v1/search_by_date?query=mobile";

interface HNHit {
  objectID: string;
  title?: string | null;
  story_title?: string | null;
  url?: string | null;
  story_url?: string | null;
  comment_text?: string | null;
  author?: string | null;
  created_at: string;
  created_at_i: number;
  _tags?: string[];
}

interface HNResponse {
  hits: HNHit[];
}

function buildTitle(hit: HNHit): string {
  if (hit.title) return hit.title;
  if (hit.story_title) return hit.story_title;
  if (hit.comment_text) {
    // Usar el comentario como fallback, truncado
    const plain = hit.comment_text.replace(/<\/?em>/g, "");
    return plain.length > 80 ? plain.slice(0, 77) + "..." : plain;
  }
  return "(No title)";
}

export async function fetchArticles(): Promise<Article[]> {
  const res = await fetch(HN_URL);
  if (!res.ok) throw new Error("Network error");
  const data: HNResponse = await res.json();

  const mapped: (Article | null)[] = data.hits.map((hit) => {
    const url = hit.url ?? hit.story_url ?? null;

    // Sin URL no lo podemos mostrar como artículo en la lista
    if (!url) return null;

    const title = buildTitle(hit);

    return {
      id: hit.objectID,
      title,
      url,
      author: hit.author ?? "Unknown",
      createdAt: hit.created_at,
      createdAtTs: hit.created_at_i,
    };
  });

  // Filtrar los null
  return mapped.filter((a): a is Article => a !== null);
}
