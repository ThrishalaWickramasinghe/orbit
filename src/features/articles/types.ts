// Shapes returned by the Spaceflight News API (v4). Field names match the API.
export type Article = {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  authors: { name: string }[];
  featured: boolean;
};

// One page of the /articles/ list. `next` is null on the last page.
export type ArticlesPage = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
};
