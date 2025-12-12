export interface Article {
  id: string;
  title: string;
  url: string | null;
  author: string;
  createdAt: string;
  createdAtTs: number;
}
